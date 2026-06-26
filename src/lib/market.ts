export interface Quote {
  price: number
  changePercent: number
  // Richer fundamentals from the yfinance-backed bridge (optional — present when available).
  name?: string
  industry?: string
  peRatio?: number
  revenueGrowth?: number
  debtToEquity?: number
  eps?: number
  trend?: {
    week?: number
    month?: number
    threeMonth?: number
    year?: number
  }
}

// Maps the app's short ticker codes to yfinance's `SYMBOL.NS` (NSE) format.
const SYMBOL_MAP: Record<string, string> = {
  RELIANCE: 'RELIANCE.NS',
  TCS:      'TCS.NS',
  ZOMATO:   'ZOMATO.NS',
  INFY:     'INFY.NS',
  WIPRO:    'WIPRO.NS',
  HDFC:     'HDFCBANK.NS',
  NIFTY50:  '^NSEI',
  TATA:     'TATAMOTORS.NS',
  BAJAJ:    'BAJFINANCE.NS',
  SWIGGY:   'SWIGGY.NS',
  ONGC:     'ONGC.NS',
  PAYTM:    'PAYTM.NS',
}

// Base URL of the stock-data API (FastAPI/yfinance).
// - Production (Vercel): same origin, so leave it '' → calls "/api/quotes".
// - Local dev: set VITE_STOCK_API_URL=http://127.0.0.1:8000 in .env.
const BASE_URL = (import.meta.env.VITE_STOCK_API_URL as string | undefined) ?? ''
const CACHE_TTL_MS = 55_000 // keep just under the typical 60s poll interval

// The bridge needs no API key — live data is on whenever it's reachable.
export const isLiveDataConfigured = true

// Module-level cache + in-flight dedupe shared across every caller, so two pages
// polling the same symbols (or React StrictMode's duplicate effects) don't refetch.
const cache = new Map<string, { quote: Quote; fetchedAt: number }>()
let inFlight: Promise<void> | null = null
let inFlightSymbols = new Set<string>()

function mapSummary(raw: any): Quote | null {
  const price = raw?.current_price
  const changePercent = raw?.change_percent
  if (typeof price !== 'number' || typeof changePercent !== 'number') return null
  const t = raw.trend_percent ?? {}
  return {
    price,
    changePercent,
    name: raw.name ?? undefined,
    industry: raw.industry ?? undefined,
    peRatio: raw.pe_ratio ?? undefined,
    revenueGrowth: raw.revenue_growth ?? undefined,
    debtToEquity: raw.debt_to_equity ?? undefined,
    eps: raw.eps ?? undefined,
    trend: {
      week: t['1_week'] ?? undefined,
      month: t['1_month'] ?? undefined,
      threeMonth: t['3_month'] ?? undefined,
      year: t['1_year'] ?? undefined,
    },
  }
}

async function fetchFromBridge(symbols: string[]): Promise<void> {
  const mapped = symbols.map(s => SYMBOL_MAP[s] ?? s)
  const url = `${BASE_URL}/api/quotes?symbols=${encodeURIComponent(mapped.join(','))}`
  try {
    const res = await fetch(url)
    if (!res.ok) return
    const data = await res.json()
    for (const ourSymbol of symbols) {
      const raw = data[SYMBOL_MAP[ourSymbol] ?? ourSymbol]
      const quote = raw ? mapSummary(raw) : null
      if (quote) cache.set(ourSymbol, { quote, fetchedAt: Date.now() })
    }
  } catch {
    // Bridge unreachable / network error — leave symbols on cached/fallback data.
  }
}

export interface HistoryPoint { t: number; v: number }

// Real close-price series for charting. Returns null if the bridge is unreachable
// or has no data, so callers can fall back to a placeholder.
export async function fetchHistory(symbol: string, range: string): Promise<HistoryPoint[] | null> {
  const mapped = SYMBOL_MAP[symbol] ?? symbol
  const url = `${BASE_URL}/api/history?symbol=${encodeURIComponent(mapped)}&range=${encodeURIComponent(range)}`
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const data = await res.json()
    const points = data?.points
    return Array.isArray(points) && points.length > 0 ? points : null
  } catch {
    return null
  }
}

export async function fetchQuotes(symbols: string[]): Promise<Record<string, Quote>> {
  const now = Date.now()
  const stale = symbols.filter(s => {
    const cached = cache.get(s)
    return !cached || now - cached.fetchedAt > CACHE_TTL_MS
  })

  // Coalesce concurrent callers needing fresh data into a single request.
  if (stale.length > 0) {
    const allRequested = stale.every(s => inFlightSymbols.has(s))
    if (!inFlight || !allRequested) {
      inFlightSymbols = new Set(stale)
      inFlight = fetchFromBridge(stale).finally(() => { inFlight = null; inFlightSymbols = new Set() })
    }
    await inFlight
  }

  const result: Record<string, Quote> = {}
  for (const s of symbols) {
    const cached = cache.get(s)
    if (cached) result[s] = cached.quote
  }
  return result
}
