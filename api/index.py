"""StockSense data API — runs as a Vercel Python serverless function.

Vercel routes `/api/*` to this file (see vercel.json) and serves the FastAPI
`app` as an ASGI application. Locally, the same app runs under uvicorn so dev
and prod behave identically:

    uvicorn api.index:app --port 8000   # from the StockSenseApp/ root

Routes are prefixed with /api so the frontend hits the same paths in both envs.
"""
from __future__ import annotations

import asyncio
import os
import sys
from concurrent.futures import ThreadPoolExecutor

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Ensure the sibling stock_data.py is importable both on Vercel (function dir on
# path) and under local uvicorn run from the project root.
sys.path.insert(0, os.path.dirname(__file__))
from stock_data import get_stock_summary, get_price_history  # noqa: E402

app = FastAPI(title="StockSense data API")

# In production frontend + API share one origin (no CORS needed), but allowing
# all keeps local dev (Vite on :5173 -> bridge on :8000) working too.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

_executor = ThreadPoolExecutor(max_workers=8)


@app.get("/api/quotes")
async def quotes(symbols: str) -> dict:
    """Batch fundamentals. `symbols` is comma-separated, e.g.
    ?symbols=RELIANCE.NS,TCS.NS — returns {symbol: summary_or_error}."""
    wanted = [s.strip() for s in symbols.split(",") if s.strip()]
    loop = asyncio.get_event_loop()

    async def one(sym: str):
        try:
            return sym, await loop.run_in_executor(_executor, get_stock_summary, sym)
        except Exception as exc:  # noqa: BLE001
            return sym, {"error": f"{type(exc).__name__}: {exc}"}

    results = await asyncio.gather(*(one(s) for s in wanted))
    return {sym: data for sym, data in results}


@app.get("/api/history")
async def history(symbol: str, range: str = "1M") -> dict:
    """Real close-price series for one symbol over a range (1W/1M/3M/1Y)."""
    loop = asyncio.get_event_loop()
    try:
        return await loop.run_in_executor(_executor, get_price_history, symbol, range)
    except Exception as exc:  # noqa: BLE001
        return {"symbol": symbol, "range": range, "points": [], "error": f"{type(exc).__name__}: {exc}"}


@app.get("/api/health")
async def health() -> dict:
    return {"ok": True}
