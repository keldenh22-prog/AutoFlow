import asyncio
import os
from contextlib import asynccontextmanager
from dataclasses import asdict

import httpx
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

from scrapers import ebay


def _load_env():
    """Load .env manually — avoids requiring python-dotenv for a one-key config."""
    env_path = os.path.join(os.path.dirname(__file__), ".env")
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, _, val = line.partition("=")
                    os.environ.setdefault(key.strip(), val.strip())


_load_env()


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.client = httpx.AsyncClient(http2=True, timeout=httpx.Timeout(15.0))
    app.state.ebay_app_id = os.environ.get("EBAY_APP_ID", "")
    app.state.ebay_cert_id = os.environ.get("EBAY_CERT_ID", "")
    yield
    await app.state.client.aclose()


app = FastAPI(title="AutoFlow API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/search")
async def search(
    year: str = Query(default=""),
    make: str = Query(default=""),
    model: str = Query(default=""),
    part: str = Query(default=""),
    address: str = Query(default=""),
):
    client = app.state.client
    app_id = app.state.ebay_app_id
    cert_id = app.state.ebay_cert_id

    outcomes = await asyncio.gather(
        ebay.search(client, app_id, year, make, model, part, cert_id=cert_id),
        return_exceptions=True,
    )

    source_names = ["ebay"]
    results = []
    errors = {}

    for name, outcome in zip(source_names, outcomes):
        if isinstance(outcome, Exception):
            errors[name] = str(outcome)
            print(f"[{name}] error: {outcome}")
        else:
            results.extend([asdict(r) for r in outcome])

    return {"results": results, "errors": errors}


@app.get("/health")
async def health():
    return {"status": "ok"}
