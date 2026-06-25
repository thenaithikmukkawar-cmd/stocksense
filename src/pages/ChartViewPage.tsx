import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

const RANGES = ['1W','1M','3M','1Y']

function genData(seed: number, points: number) {
  const d = []
  let v = 200 + seed * 5
  for (let i = 0; i < points; i++) {
    v += (Math.random() - 0.48) * 12
    d.push({ t: i, v: Math.round(v * 10) / 10 })
  }
  return d
}

const STOCKS: Record<string, { name: string; price: string; chg: string; up: boolean; sector: string;
  metrics: { label: string; value: string; verdict: string; note: string; color: string }[] }> = {
  ZOMATO: {
    name:'Zomato', price:'₹245.30', chg:'+5.3%', up:true, sector:'Food Delivery · NSE',
    metrics:[
      { label:'P/E Ratio',    value:'48.2',  verdict:'⚠️', note:'A bit high — means people are paying a lot for hope', color:'#FFB800' },
      { label:'Revenue Growth',value:'+22%', verdict:'✅', note:'Growing fast — good sign', color:'#00FF87' },
      { label:'Debt/Equity',  value:'0.1',   verdict:'✅', note:'Almost no debt — healthy', color:'#00FF87' },
      { label:'EPS',          value:'₹2.4',  verdict:'⚠️', note:'Low profit per share yet', color:'#FFB800' },
    ],
  },
  RELIANCE: {
    name:'Reliance Ind.', price:'₹2,847', chg:'+2.1%', up:true, sector:'Conglomerate · NSE',
    metrics:[
      { label:'P/E Ratio',    value:'24.1',  verdict:'✅', note:'Reasonable for a conglomerate this size', color:'#00FF87' },
      { label:'Revenue Growth',value:'+8%',  verdict:'✅', note:'Steady growth across divisions', color:'#00FF87' },
      { label:'Debt/Equity',  value:'0.4',   verdict:'✅', note:'Manageable debt levels', color:'#00FF87' },
      { label:'EPS',          value:'₹118',  verdict:'✅', note:'Strong earnings per share', color:'#00FF87' },
    ],
  },
  TCS: {
    name:'TCS', price:'₹3,612', chg:'-0.8%', up:false, sector:'IT Services · NSE',
    metrics:[
      { label:'P/E Ratio',    value:'29.4',  verdict:'✅', note:'Fair for a premium IT company', color:'#00FF87' },
      { label:'Revenue Growth',value:'+4%',  verdict:'⚠️', note:'Slower growth — mature company', color:'#FFB800' },
      { label:'Debt/Equity',  value:'0.02',  verdict:'✅', note:'Almost zero debt — excellent', color:'#00FF87' },
      { label:'EPS',          value:'₹124',  verdict:'✅', note:'Very strong profitability', color:'#00FF87' },
    ],
  },
}

const FALLBACK = STOCKS['ZOMATO']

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
  const stock = STOCKS[ticker] ?? FALLBACK
  const [range, setRange] = useState('1M')
  const [expanded, setExpanded] = useState<string|null>(null)
  const pts = range==='1W'?7:range==='1M'?30:range==='3M'?90:365
  const data = genData(ticker.charCodeAt(0), pts)
  const min = Math.min(...data.map(d=>d.v))
  const max = Math.max(...data.map(d=>d.v))

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-10">
        <button onClick={() => navigate('/charts')} className="text-white/40 hover:text-white text-sm mb-6 block transition-colors fade-in">
          ← Back to Charts
        </button>

        {/* Header */}
        <div className="flex items-start justify-between mb-6 fade-in">
          <div>
            <h1 className="text-white font-bold text-3xl" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>{stock.name}</h1>
            <p className="text-white/40 text-sm mt-1">{stock.sector}</p>
          </div>
          <div className="text-right">
            <p className="text-white font-bold text-2xl font-mono-data">{stock.price}</p>
            <p className="font-bold text-sm font-mono-data mt-0.5" style={{ color: stock.up ? '#00FF87' : '#FF4D4D' }}>{stock.chg}</p>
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
            {stock.metrics.map(m => (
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
