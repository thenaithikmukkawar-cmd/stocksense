import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { TrendingUp, TrendingDown, Search } from 'lucide-react'
import { useLiveQuotes, formatINR, formatPercent } from '../hooks/useLiveQuotes'

const COMPANIES = [
  { sym:'TATA',     name:'Tata Motors',      sector:'Automobiles',   chg:'+3.1%', up:true,  price:'₹892' },
  { sym:'ZOMATO',   name:'Zomato',           sector:'Food Delivery', chg:'+5.3%', up:true,  price:'₹245' },
  { sym:'INFY',     name:'Infosys',          sector:'IT Services',   chg:'+1.2%', up:true,  price:'₹1,489' },
  { sym:'WIPRO',    name:'Wipro',            sector:'IT Services',   chg:'-1.1%', up:false, price:'₹456' },
  { sym:'HDFC',     name:'HDFC Bank',        sector:'Banking',       chg:'+0.4%', up:true,  price:'₹1,672' },
  { sym:'NIFTY50',  name:'Nifty 50 Index',   sector:'Index',         chg:'+0.7%', up:true,  price:'₹23,450' },
  { sym:'RELIANCE', name:'Reliance Ind.',    sector:'Conglomerate',  chg:'+2.1%', up:true,  price:'₹2,847' },
  { sym:'TCS',      name:'TCS',              sector:'IT Services',   chg:'-0.8%', up:false, price:'₹3,612' },
  { sym:'BAJAJ',    name:'Bajaj Finance',    sector:'NBFC',          chg:'+1.8%', up:true,  price:'₹6,720' },
  { sym:'SWIGGY',   name:'Swiggy',           sector:'Food Delivery', chg:'+2.9%', up:true,  price:'₹378' },
  { sym:'ONGC',     name:'ONGC',             sector:'Energy',        chg:'-0.5%', up:false, price:'₹264' },
  { sym:'PAYTM',    name:'Paytm',            sector:'Fintech',       chg:'+4.2%', up:true,  price:'₹812' },
]

export default function ChartsPage() {
  const [q, setQ] = useState('')
  const { quotes, isLive } = useLiveQuotes(COMPANIES.map(c => c.sym))
  const liveCompanies = COMPANIES.map(c => {
    const quote = quotes[c.sym]
    return quote
      ? { ...c, price: formatINR(quote.price), chg: formatPercent(quote.changePercent), up: quote.changePercent >= 0 }
      : c
  })
  const filtered = liveCompanies.filter(c =>
    c.sym.toLowerCase().includes(q.toLowerCase()) ||
    c.name.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-10">
        <div className="mb-8 fade-in">
          <h1 className="text-white font-bold text-3xl mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>
            📊 Chart Explorer
          </h1>
          <p className="text-white/50 text-sm flex items-center gap-2">
            Pick a company and read the signals.
            {isLive && (
              <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#00FF87]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00FF87] animate-pulse"/> Live
              </span>
            )}
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8 fade-in" style={{ animationDelay:'0.1s' }}>
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"/>
          <input value={q} onChange={e => setQ(e.target.value)}
            placeholder="Search company or ticker..."
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-white text-sm outline-none transition-all"
            style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', fontFamily:"'Inter',sans-serif" }}/>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 fade-in" style={{ animationDelay:'0.15s' }}>
          {filtered.map(c => (
            <Link key={c.sym} to={`/charts/${c.sym}`}
              className="glass-card glass-card-hover p-5 group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
                  style={{ background: c.up ? 'rgba(0,255,135,0.12)' : 'rgba(255,77,77,0.12)', color: c.up ? '#00FF87' : '#FF4D4D', fontFamily:"'Space Grotesk',sans-serif" }}>
                  {c.sym.slice(0,2)}
                </div>
                <div className="flex items-center gap-1">
                  {c.up ? <TrendingUp size={12} color="#00FF87"/> : <TrendingDown size={12} color="#FF4D4D"/>}
                  <span className="text-xs font-bold font-mono-data" style={{ color: c.up ? '#00FF87' : '#FF4D4D' }}>{c.chg}</span>
                </div>
              </div>
              <p className="text-white font-bold text-sm" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{c.sym}</p>
              <p className="text-white/40 text-xs mt-0.5 truncate">{c.name}</p>
              <p className="text-white font-semibold text-sm mt-2 font-mono-data">{c.price}</p>
              <p className="text-white/30 text-[10px] mt-0.5">{c.sector}</p>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  )
}
