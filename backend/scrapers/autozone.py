from playwright.async_api import Browser
from urllib.parse import quote_plus
from .base import PartResult, parse_price

SELLER = "AutoZone"
BASE_URL = "https://www.autozone.com"


async def search(browser: Browser, year: str, make: str, model: str, part: str) -> list[PartResult]:
    query = f"{year} {make} {model} {part}"
    url = f"{BASE_URL}/searchresult?searchText={quote_plus(query)}"

    # Isolated context per request (fresh cookies, no cross-contamination)
    context = await browser.new_context(
        user_agent=(
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/124.0.0.0 Safari/537.36"
        ),
        locale="en-CA",
        viewport={"width": 1280, "height": 800},
    )
    page = await context.new_page()

    results: list[PartResult] = []
    try:
        await page.goto(url, wait_until="domcontentloaded", timeout=20_000)

        # Wait for product cards — selector may need tuning if AutoZone updates their markup
        await page.wait_for_selector(
            "[data-testid='product-result'], [class*='product-result'], [class*='ProductListingCard']",
            timeout=10_000,
        )

        cards = await page.query_selector_all(
            "[data-testid='product-result'], [class*='product-result'], [class*='ProductListingCard']"
        )

        for card in cards[:8]:
            try:
                title_el = await card.query_selector(
                    "[data-testid='product-name'], [class*='product-name'], h3, h2"
                )
                price_el = await card.query_selector(
                    "[data-testid='formatted-price'], [class*='shelf-price'], [class*='product-price']"
                )
                link_el = await card.query_selector("a[href]")

                if not title_el or not price_el:
                    continue

                title = (await title_el.inner_text()).strip()
                price = parse_price(await price_el.inner_text(), to_cad=True)
                href = await link_el.get_attribute("href") if link_el else ""
                full_url = f"{BASE_URL}{href}" if href and href.startswith("/") else href or ""

                if not title or price <= 0:
                    continue

                results.append(PartResult(
                    part_name=part,
                    vehicle=f"{year} {make} {model}",
                    price=price,
                    currency="CAD",
                    shipping_days=3,
                    seller=SELLER,
                    title=title,
                    url=full_url,
                ))
            except Exception:
                continue
    finally:
        await context.close()

    return results
