import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const DECKS = [
  { id:'basics',    emoji:'🟢', label:'Basics',    desc:'Price, Volume, Market Cap', count:8,  color:'#00FF87', done:5 },
  { id:'valuation', emoji:'🔵', label:'Valuation', desc:'P/E, EPS, Book Value',      count:8,  color:'#00C2FF', done:2 },
  { id:'risk',      emoji:'🟣', label:'Risk',      desc:'Volatility, Beta, 52W Range',count:7, color:'#c084fc', done:0 },
  { id:'growth',    emoji:'🔴', label:'Growth',    desc:'Revenue Growth, ROE, D/E',   count:7, color:'#FF4D4D', done:0 },
]

const TERMS = [
  { id:'pe-ratio',    term:'P/E Ratio',        deck:'Valuation', known:true  },
  { id:'market-cap',  term:'Market Cap',       deck:'Basics',    known:true  },
  { id:'eps',         term:'EPS',              deck:'Valuation', known:false },
  { id:'volume',      term:'Volume',           deck:'Basics',    known:true  },
  { id:'beta',        term:'Beta',             deck:'Risk',      known:false },
  { id:'roe',         term:'ROE',              deck:'Growth',    known:false },
]

export default function LearnPage() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-10">

        <div className="mb-8 fade-in">
          <h1 className="text-white font-bold text-3xl mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>
            📚 Learn Terms
          </h1>
          <p className="text-white/50 text-sm">Choose a deck to start flipping cards.</p>
        </div>

        {/* Deck grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12 fade-in" style={{ animationDelay:'0.1s' }}>
          {DECKS.map(d => (
            <Link key={d.id} to={`/learn/${d.id}`}
              className="glass-card glass-card-hover p-6 group relative overflow-hidden">
              {/* background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 pointer-events-none"
                style={{ background: d.color, transform:'translate(30%,-30%)' }}/>
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{d.emoji}</span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full font-mono-data"
                  style={{ background:`${d.color}18`, color: d.color, border:`1px solid ${d.color}30` }}>
                  {d.done}/{d.count}
                </span>
              </div>
              <p className="text-white font-bold text-xl mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{d.label}</p>
              <p className="text-white/45 text-sm mb-4">{d.desc}</p>
              <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.08)' }}>
                <div className="h-full rounded-full transition-all" style={{ width:`${(d.done/d.count)*100}%`, background: d.color }}/>
              </div>
              <p className="text-white/30 text-xs mt-2">{Math.round((d.done/d.count)*100)}% complete</p>
            </Link>
          ))}
        </div>

        {/* Recent terms */}
        <div className="fade-in" style={{ animationDelay:'0.2s' }}>
          <h2 className="text-white font-bold text-lg mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Recently Studied</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {TERMS.map(t => (
              <Link key={t.id} to={`/learn/term/${t.id}`}
                className="glass-card glass-card-hover p-4 flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold text-sm" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{t.term}</p>
                  <p className="text-white/35 text-xs mt-0.5">{t.deck}</p>
                </div>
                <span className="text-base ml-2">{t.known ? '✅' : '😕'}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
