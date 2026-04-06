from dataclasses import dataclass, field
import re

# Fixed USD → CAD rate for MVP (update periodically)
USD_TO_CAD = 1.38

# Realistic browser headers to avoid basic bot detection
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Language": "en-CA,en;q=0.9",
    "Accept-Encoding": "gzip, deflate, br",
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Upgrade-Insecure-Requests": "1",
}


@dataclass
class PartResult:
    part_name: str
    vehicle: str
    price: float
    currency: str = "CAD"
    shipping_days: int = 0
    seller: str = ""
    title: str = ""
    url: str = ""


def parse_price(text: str, to_cad: bool = False) -> float:
    """Extract a float price from a string like '$24.99' or 'CAD 31.49'."""
    match = re.search(r"[\d,]+\.?\d*", text.replace(",", ""))
    if not match:
        return 0.0
    value = float(match.group().replace(",", ""))
    return round(value * USD_TO_CAD, 2) if to_cad else value
