import httpx
import base64
import time

from .base import PartResult, parse_price

SELLER_LABEL = "eBay"

# eBay Browse API (replaces deprecated Finding API)
# Requires App ID (Client ID) AND Cert ID (Client Secret) from:
# https://developer.ebay.com/my/keys
# Add both to backend/.env:
#   EBAY_APP_ID=...
#   EBAY_CERT_ID=...

OAUTH_URL = "https://api.ebay.com/identity/v1/oauth2/token"
BROWSE_API = "https://api.ebay.com/buy/browse/v1/item_summary/search"
MOTORS_CATEGORY_ID = "6030"

# Simple in-memory token cache (per process)
_token_cache: dict = {"token": None, "expires_at": 0.0}


def _get_app_token(app_id: str, cert_id: str) -> str:
    """Return a cached OAuth Application access token, refreshing if needed."""
    if time.time() < _token_cache["expires_at"] - 60:
        return _token_cache["token"]

    credentials = base64.b64encode(f"{app_id}:{cert_id}".encode()).decode()

    resp = httpx.post(
        OAUTH_URL,
        headers={
            "Content-Type": "application/x-www-form-urlencoded",
            "Authorization": f"Basic {credentials}",
        },
        data={
            "grant_type": "client_credentials",
            "scope": "https://api.ebay.com/oauth/api_scope",
        },
        timeout=10,
    )
    resp.raise_for_status()
    data = resp.json()

    _token_cache["token"] = data["access_token"]
    _token_cache["expires_at"] = time.time() + data["expires_in"]
    return _token_cache["token"]


async def search(
    client: httpx.AsyncClient,
    app_id: str,
    year: str,
    make: str,
    model: str,
    part: str,
    cert_id: str = "",
) -> list[PartResult]:

    if not app_id:
        raise ValueError("EBAY_APP_ID not set — see backend/.env")
    if not cert_id:
        raise ValueError("EBAY_CERT_ID not set — see backend/.env")

    token = _get_app_token(app_id, cert_id)
    keywords = f"{year} {make} {model} {part}"

    resp = await client.get(
        BROWSE_API,
        headers={
            "Authorization": f"Bearer {token}",
            "X-EBAY-C-MARKETPLACE-ID": "EBAY_US",
            "Content-Type": "application/json",
        },
        params={
            "q": keywords,
            "category_ids": MOTORS_CATEGORY_ID,
            "limit": "10",
        },
        timeout=15,
    )
    resp.raise_for_status()
    data = resp.json()

    items = data.get("itemSummaries", [])

    results: list[PartResult] = []
    for item in items:
        try:
            title = item.get("title", "")
            price_raw = item.get("price", {}).get("value", "0")
            price = parse_price(str(price_raw), to_cad=True)
            url = item.get("itemWebUrl", "")
            seller = item.get("seller", {}).get("username", "eBay")

            # Shipping: shippingOptions list; free shipping → fast, else standard
            shipping_options = item.get("shippingOptions", [])
            ship_cost = float(
                shipping_options[0].get("shippingCost", {}).get("value", "5")
                if shipping_options else "5"
            )
            shipping_days = 3 if ship_cost == 0 else 7

            if not title or price <= 0:
                continue

            results.append(PartResult(
                part_name=part,
                vehicle=f"{year} {make} {model}",
                price=price,
                currency="CAD",
                shipping_days=shipping_days,
                seller=f"eBay / {seller}",
                title=title,
                url=url,
            ))

        except Exception:
            continue

    return results
