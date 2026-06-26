"""Open-source stock data extraction, powered by yfinance (no API key required).

yfinance pulls the same public data Yahoo Finance's own website uses, so this
gives the metrics StockSense needs without a paid/rate-limited API key.
"""
from __future__ import annotations

import yfinance as yf


def _pct_change(closes, days: int) -> float | None:
    """% change between the most recent close and the close `days` trading days ago."""
    if len(closes) < days + 1:
        return None
    latest = closes.iloc[-1]
    past = closes.iloc[-(days + 1)]
    if past == 0:
        return None
    return round(float((latest - past) / past * 100), 2)


_RANGE_TO_PERIOD = {
    "1W": ("5d", "30m"),
    "1M": ("1mo", "1d"),
    "3M": ("3mo", "1d"),
    "1Y": ("1y", "1d"),
}


def get_price_history(symbol: str, range: str = "1M") -> dict:
    """Real close-price series for charting.

    Args:
        symbol: Ticker symbol, e.g. "RELIANCE.NS".
        range: One of "1W", "1M", "3M", "1Y".

    Returns:
        dict with `symbol`, `range`, and `points` (list of {t, v} where v is the
        close price). Empty `points` if no data.
    """
    period, interval = _RANGE_TO_PERIOD.get(range.upper(), ("1mo", "1d"))
    ticker = yf.Ticker(symbol)
    history = ticker.history(period=period, interval=interval)

    points = []
    if not history.empty:
        for i, close in enumerate(history["Close"].tolist()):
            if close is not None:
                points.append({"t": i, "v": round(float(close), 2)})

    return {"symbol": symbol, "range": range.upper(), "points": points}


def get_stock_summary(symbol: str) -> dict:
    """Fetch a stock's price, fundamentals, and short/long-term trend.

    Args:
        symbol: Ticker symbol, e.g. "RELIANCE.NS" (NSE) or "AAPL" (US).

    Returns:
        dict with symbol, name, current_price, change_percent, industry,
        pe_ratio, revenue_growth, debt_to_equity, eps, and trend_percent
        (1 week / 1 month / 3 month / 1 year).
    """
    ticker = yf.Ticker(symbol)
    info = ticker.info

    history = ticker.history(period="1y")
    closes = history["Close"] if not history.empty else None

    trend_percent = {
        "1_week": _pct_change(closes, 5) if closes is not None else None,
        "1_month": _pct_change(closes, 21) if closes is not None else None,
        "3_month": _pct_change(closes, 63) if closes is not None else None,
        "1_year": _pct_change(closes, len(closes) - 1) if closes is not None and len(closes) > 1 else None,
    }

    return {
        "symbol": info.get("symbol", symbol),
        "name": info.get("longName") or info.get("shortName"),
        "current_price": info.get("currentPrice") or info.get("regularMarketPrice"),
        "change_percent": info.get("regularMarketChangePercent"),
        "industry": info.get("industry"),
        "pe_ratio": info.get("trailingPE"),
        "revenue_growth": info.get("revenueGrowth"),
        "debt_to_equity": info.get("debtToEquity"),
        "eps": info.get("trailingEps"),
        "trend_percent": trend_percent,
    }
