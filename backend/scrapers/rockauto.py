import httpx
from bs4 import BeautifulSoup
from urllib.parse import quote_plus
from .base import PartResult, HEADERS, parse_price

SELLER = "RockAuto"
BASE_URL = "https://www.rockauto.com"


async def search(client: httpx.AsyncClient, year: str, make: str, model: str, part: str) -> list[PartResult]:
    query = f"{year} {make} {model} {part}"
    url = f"{BASE_URL}/en/partsearch/?q={quote_plus(query)}"

    headers = {
        **HEADERS,
        "Referer": "https://www.rockauto.com/",
    }

    resp = await client.get(url, headers=headers, timeout=15)
    resp.raise_for_status()

    soup = BeautifulSoup(resp.text, "lxml")
    results: list[PartResult] = []

    # RockAuto listing rows
    for row in soup.select("[class*='listing-container']")[:8]:
        try:
            title_el = row.select_one("[class*='listing-final-manufacturer'], [class*='listing-text']")
            price_el = row.select_one("[class*='listing-price']")
            link_el = row.select_one("a[href*='/en/catalog/']")

            if not title_el or not price_el:
                continue

            title = title_el.get_text(strip=True)
            price = parse_price(price_el.get_text(strip=True), to_cad=True)
            href = link_el["href"] if link_el else ""
            url_full = f"{BASE_URL}{href}" if href.startswith("/") else href

            if price <= 0:
                continue

            results.append(PartResult(
                part_name=part,
                vehicle=f"{year} {make} {model}",
                price=price,
                currency="CAD",
                shipping_days=5,
                seller=SELLER,
                title=title,
                url=url_full,
            ))
        except Exception:
            continue

    return results
