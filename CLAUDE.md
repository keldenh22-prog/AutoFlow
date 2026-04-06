# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

See `.claude/rules/` for MVP constraints, tech stack rules, response style, and the product roadmap.

## Mistakes & Lessons Learned

A running log of mistakes made during development. Future Claude instances must read this before acting.

| # | Mistake | What happened | Never do this again |
|---|---------|---------------|---------------------|
| 1 | Built `PartDropdown.tsx` (custom dropdown) to style `<optgroup>` labels | User didn't like it and asked to revert immediately | Don't replace native `<select>/<optgroup>` with a custom dropdown component unless the user explicitly asks for it |
| 2 | Sent user a localhost link when asked to "open the website" | User had to manually open it themselves | Always open the site directly in Chrome via `open -a "Google Chrome" http://localhost:3000` — never send a link |

---

## Preferences

- When asked to open or view the website, open it directly in Chrome using `open -a "Google Chrome" http://localhost:3000` — do not ask or send the link.

---

## Running the Project

**Backend** (FastAPI, port 8000):
```bash
cd backend
source .venv/bin/activate
uvicorn main:app --port 8000
```

**Frontend** (Next.js, port 3000):
```bash
cd frontend
npm run dev
```

**Required config** — `backend/.env` must contain both keys:
```
EBAY_APP_ID=your_app_id_here
EBAY_CERT_ID=your_cert_id_here
```
Get these from https://developer.ebay.com/my/keys (Production keyset → App ID / Cert ID).

**Lint:**
```bash
cd frontend && npm run lint
```

**Build for production:**
```bash
cd frontend && npm run build
```

---

## Architecture

Two-process app: Next.js frontend calls a FastAPI backend over HTTP.

### Request flow

```
SearchBar (year/make/model/part) + Hero (address)
  → page.tsx handleSearch()
  → GET http://localhost:8000/search?year=&make=&model=&part=&address=
  → main.py asyncio.gather() across scraper modules
  → { results: PartResult[], errors: { source: message } }
  → ResultsGrid (badges: Best Price, Fastest Delivery) → PartCard[]
```

### Frontend (`frontend/src/`)

| Path | Purpose |
|---|---|
| `app/page.tsx` | State owner — holds `SearchFields` (year/make/model/part/address), results, loading, error state |
| `components/Hero.tsx` | Hero section — renders `SearchBar` + a separate Delivery Location input below it |
| `components/SearchBar.tsx` | Four-field form (Year dropdown, Make dropdown, Model dynamic dropdown, Part grouped `<optgroup>`) |
| `components/ResultsGrid.tsx` | Computes `cheapestIdx` / `fastestIdx`, passes `isBestPrice` / `isFastest` props to each `PartCard` |
| `components/PartCard.tsx` | Renders one result; shows green "Best Price" and/or yellow "Fastest Delivery" badges when flagged |
| `lib/vehicleData.ts` | Static data: `modelsByMake` (Ford fully populated, others empty) and `partGroups` (8 grouped categories) |
| `types/part.ts` | Single `Part` interface — must stay in sync with backend `PartResult` |

The `Part` interface is the contract between frontend and backend. All scrapers must produce this shape.

### Backend (`backend/`)

| Path | Purpose |
|---|---|
| `main.py` | FastAPI app, CORS (localhost:3000 only), `/search` and `/health` endpoints, shared `httpx.AsyncClient` in lifespan, manual `.env` loader (no python-dotenv) |
| `scrapers/base.py` | `PartResult` dataclass, `parse_price()`, USD→CAD rate (1.38, hardcoded), shared browser headers |
| `scrapers/ebay.py` | eBay Browse API — primary source, requires `EBAY_APP_ID` + `EBAY_CERT_ID`; caches OAuth token in-process |
| `scrapers/rockauto.py` | httpx + BeautifulSoup — best-effort, selectors may drift |
| `scrapers/autozone.py` | Playwright — blocked by Akamai in practice |
| `scrapers/advance.py` | Playwright — blocked by PerimeterX in practice |

**Scraper reliability today:** eBay Browse API is the only consistently working source. AutoZone and Advance Auto Parts use commercial bot detection. RockAuto's search page is JS-rendered so httpx returns no results. These scrapers are retained for future iteration.

**Concurrency model:** `asyncio.gather(..., return_exceptions=True)` — each scraper failure is isolated. The response always includes an `errors` dict so the frontend can surface partial-failure warnings.

### Key design decisions

- **eBay auth** — `scrapers/ebay.py` exchanges `EBAY_APP_ID` + `EBAY_CERT_ID` for an OAuth token via `client_credentials` grant. Token is cached in a module-level dict and refreshed automatically 60 seconds before expiry.
- **USD→CAD conversion** happens inside `parse_price()` in `base.py` at a fixed 1.38 rate. Update this constant when integrating a real FX feed.
- **address field** is collected in `Hero.tsx` and passed to `/search` as a query param. The backend accepts it but does not yet use it — placeholder for future delivery-time estimation based on seller location.
- **Best Price / Fastest Delivery badges** are computed in `ResultsGrid.tsx` by finding the min-price and min-shipping_days indices. Currently both badges land on the same card (cheapest) since real delivery data isn't differentiated yet. TODO: split onto separate cards once geolocation/API data is available.
- **`modelsByMake`** in `vehicleData.ts` currently only has Ford models populated. Other makes fall back to a free-text input.
- **`partGroups`** is the single source of truth for the Part dropdown — both the UI `<optgroup>` and any backend filtering should reference this list.
