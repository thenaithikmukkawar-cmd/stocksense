import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { useLiveQuotes, formatINR, formatPercent } from '../hooks/useLiveQuotes'
import { fetchHistory, type HistoryPoint } from '../lib/market'

const RANGES = ['1W','1M','3M','1Y']

// Display names for the known tickers (yfinance's longName is also used as a fallback).
const NAMES: Record<string, string> = {
  RELIANCE:'Reliance Ind.', TCS:'TCS', ZOMATO:'Zomato', INFY:'Infosys', WIPRO:'Wipro',
  HDFC:'HDFC Bank', NIFTY50:'Nifty 50', TATA:'Tata Motors', BAJAJ:'Bajaj Finance',
  SWIGGY:'Swiggy', ONGC:'ONGC', PAYTM:'Paytm',
}

// Placeholder series while real history loads (or if the bridge is offline).
function genData(seed: number, points: number) {
  const d = []
  let v = 200 + seed * 5
  for (let i = 0; i < points; i++) {
    v += (Math.random() - 0.48) * 12
    d.push({ t: i, v: Math.round(v * 10) / 10 })
  }
  return d
}

// Beginner-friendly verdict + note for each fundamental, derived from the live value.
function judgePE(pe?: number) {
  if (pe == null) return { verdict:'—', note:'No P/E available for this stock.', color:'#8892A4' }
  if (pe < 15) return { verdict:'✅', note:'Low — you’re not overpaying for earnings.', color:'#00FF87' }
  if (pe <= 30) return { verdict:'✅', note:'Reasonable for a company this size.', color:'#00FF87' }
  return { verdict:'⚠️', note:'High — the market is pricing in a lot of growth/hope.', color:'#FFB800' }
}
function judgeGrowth(g?: number) {
  if (g == null) return { verdict:'—', note:'No revenue-growth data available.', color:'#8892A4' }
  if (g >= 0.10) return { verdict:'✅', note:'Growing fast — a good sign.', color:'#00FF87' }
  if (g >= 0) return { verdict:'⚠️', note:'Slow growth — a more mature company.', color:'#FFB800' }
  return { verdict:'⚠️', note:'Revenue is shrinking — be cautious.', color:'#FF4D4D' }
}
function judgeDE(de?: number) {
  if (de == null) return { verdict:'—', note:'No debt/equity data available.', color:'#8892A4' }
  // yfinance reports D/E as a percentage (e.g. 36.6 = 0.37x).
  const ratio = de > 5 ? de / 100 : de
  if (ratio <= 0.5) return { verdict:'✅', note:'Low debt — a healthy balance sheet.', color:'#00FF87' }
  if (ratio <= 1.5) return { verdict:'⚠️', note:'Moderate debt — manageable but watch it.', color:'#FFB800' }
  return { verdict:'⚠️', note:'High debt relative to equity — riskier.', color:'#FF4D4D' }
}
function judgeEPS(eps?: number) {
  if (eps == null) return { verdict:'—', note:'No EPS data available.', color:'#8892A4' }
  if (eps > 0) return { verdict:'✅', note:'Positive earnings per share — profitable.', color:'#00FF87' }
  return { verdict:'⚠️', note:'Negative EPS — not profitable yet.', color:'#FF4D4D' }
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { value: number }[] }) => {
  if (active && payload?.length) {
    return (
      <div className="px-3 py-2 rounded-xl text-sm" style={{ background:'rgba(13,13,26,0.95)', border:'1px solid rgba(255,255,255,0.15)' }}>
        <span className="text-white font-bold font-mono-data">₹{payload[0].value}</span>
      </div>
    )
  }
  return null
}

export default function ChartViewPage() {
  const { ticker = 'ZOMATO' } = useParams()
  const navigate = useNavigate()
  const [range, setRange] = useState('1M')
  const [expanded, setExpanded] = useState<string|null>(null)
  const [history, setHistory] = useState<HistoryPoint[] | null>(null)
  const [loadingHistory, setLoadingHistory] = useState(true)

  const { quotes, isLive } = useLiveQuotes([ticker])
  const quote = quotes[ticker]

  // Load real history whenever the ticker or range changes.
  useEffect(() => {
    let cancelled = false
    setLoadingHistory(true)
    fetchHistory(ticker, range).then(points => {
      if (!cancelled) { setHistory(points); setLoadingHistory(false) }
    })
    return () => { cancelled = true }
  }, [ticker, range])

  const pts = range==='1W'?7:range==='1M'?30:range==='3M'?90:365
  const data = history ?? genData(ticker.charCodeAt(0), pts)
  const min = Math.min(...data.map(d=>d.v))
  const max = Math.max(...data.map(d=>d.v))

  const name = quote?.name || NAMES[ticker] || ticker
  const sector = quote?.industry ? `${quote.industry} · NSE` : 'NSE'
  const up = quote ? quote.changePercent >= 0 : true
  const priceStr = quote ? formatINR(quote.price) : '—'
  const chgStr = quote ? formatPercent(quote.changePercent) : ''

  const pe = judgePE(quote?.peRatio)
  const growth = judgeGrowth(quote?.revenueGrowth)
  const de = judgeDE(quote?.debtToEquity)
  const eps = judgeEPS(quote?.eps)
  const deRatio = quote?.debtToEquity != null ? (quote.debtToEquity > 5 ? quote.debtToEquity / 100 : quote.debtToEquity) : null

  const metrics = [
    { label:'P/E Ratio',       value: quote?.peRatio != null ? quote.peRatio.toFixed(1) : '—', ...pe },
    { label:'Revenue Growth',  value: quote?.revenueGrowth != null ? `${quote.revenueGrowth >= 0 ? '+' : ''}${Math.round(quote.revenueGrowth*100)}%` : '—', ...growth },
    { label:'Debt/Equity',     value: deRatio != null ? deRatio.toFixed(2) : '—', ...de },
    { label:'EPS',             value: quote?.eps != null ? `₹${quote.eps.toFixed(0)}` : '—', ...eps },
  ]

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-10">
        <button onClick={() => navigate('/charts')} className="text-white/40 hover:text-white text-sm mb-6 block transition-colors fade-in">
          ← Back to Charts
        </button>

        {/* Header */}
        <div className="flex items-start justify-between mb-6 fade-in">
          <div>
            <h1 className="text-white font-bold text-3xl flex items-center gap-3" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>
              {name}
              {isLive && quote && (
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#00FF87]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00FF87] animate-pulse"/> Live
                </span>
              )}
            </h1>
            <p className="text-white/40 text-sm mt-1">{sector}</p>
          </div>
          <div className="text-right">
            <p className="text-white font-bold text-2xl font-mono-data">{priceStr}</p>
            <p className="font-bold text-sm font-mono-data mt-0.5" style={{ color: up ? '#00FF87' : '#FF4D4D' }}>{chgStr}</p>
          </div>
        </div>

        {/* Chart */}
        <div className="glass-card p-6 mb-6 fade-in" style={{ animationDelay:'0.1s' }}>
          <div className="flex gap-2 mb-6">
            {RANGES.map(r => (
              <button key={r} onClick={() => setRange(r)}
                className="px-4 py-1.5 rounded-full text-xs font-bold transition-all"
                style={{
                  fontFamily:"'Space Grotesk',sans-serif",
                  background: r===range ? '#00FF87' : 'rgba(255,255,255,0.06)',
                  color: r===range ? '#0D0D1A' : 'rgba(255,255,255,0.5)',
                }}>
                {r}
              </button>
            ))}
            {loadingHistory && <span className="text-white/30 text-xs self-center ml-2">loading…</span>}
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data} margin={{ top:4, right:4, bottom:4, left:4 }}>
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00FF87"/>
                  <stop offset="100%" stopColor="#00C2FF"/>
                </linearGradient>
              </defs>
              <XAxis hide/>
              <YAxis domain={[min*0.98, max*1.02]} hide/>
              <Tooltip content={<CustomTooltip/>}/>
              <ReferenceLine y={data[0].v} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4"/>
              <Line type="monotone" dataKey="v" stroke="url(#lineGrad)" strokeWidth={2.5} dot={false} activeDot={{ r:5, fill:'#00FF87', strokeWidth:0 }}/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Metrics */}
        <div className="fade-in" style={{ animationDelay:'0.2s' }}>
          <h2 className="text-white font-bold text-lg mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>📌 What to look at</h2>
          <div className="flex flex-col gap-3">
            {metrics.map(m => (
              <div key={m.label}
                className="glass-card p-4 cursor-pointer transition-all hover:border-white/15"
                onClick={() => setExpanded(expanded===m.label ? null : m.label)}>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm font-medium">{m.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-white font-bold text-sm font-mono-data" style={{ color: m.color }}>{m.value}</span>
                    <span className="text-base">{m.verdict}</span>
                  </div>
                </div>
                {expanded === m.label && (
                  <p className="text-white/50 text-xs mt-3 pt-3 border-t border-white/10 leading-relaxed">{m.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
