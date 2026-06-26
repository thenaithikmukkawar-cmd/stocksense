import { useEffect, useState } from 'react'
import { fetchQuotes, isLiveDataConfigured, type Quote } from '../lib/market'

export function useLiveQuotes(symbols: string[], intervalMs = 60_000) {
  const [quotes, setQuotes] = useState<Record<string, Quote>>({})
  const symbolsKey = symbols.join(',')

  useEffect(() => {
    if (!isLiveDataConfigured) return
    let cancelled = false

    async function load() {
      const result = await fetchQuotes(symbolsKey.split(','))
      if (!cancelled) setQuotes(prev => ({ ...prev, ...result }))
    }

    load()
    const id = setInterval(load, intervalMs)
    return () => { cancelled = true; clearInterval(id) }
  }, [symbolsKey, intervalMs])

  return { quotes, isLive: isLiveDataConfigured }
}

export function formatINR(price: number) {
  return `₹${Math.round(price).toLocaleString('en-IN')}`
}

export function formatPercent(changePercent: number) {
  const sign = changePercent >= 0 ? '+' : ''
  return `${sign}${changePercent.toFixed(1)}%`
}
