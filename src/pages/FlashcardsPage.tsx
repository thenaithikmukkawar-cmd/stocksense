import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useProgress } from '../store/progress'

const DECKS: Record<string, { term: string; front: string; back: string; tip: string; range: string }[]> = {
  basics: [
    { term:'Market Cap', front:'Market Cap', back:'Total value of all shares. Share price × total shares = market cap.', tip:'Think of it as the price tag on the whole company.', range:'Small <₹5,000Cr · Large >₹20,000Cr' },
    { term:'Volume',     front:'Volume',     back:'Number of shares traded in a day. High volume = lots of interest.', tip:'Like foot traffic in a store — more people = more action.', range:'High volume confirms price moves' },
    { term:'Price',      front:'Price',      back:'What one share costs right now. Moves every second the market is open.', tip:'Just the cost of buying a single slice of the company.', range:'Varies widely by stock' },
  ],
  valuation: [
    { term:'P/E Ratio',  front:'P/E Ratio',  back:'Price divided by earnings. Tells you how much you pay for ₹1 of profit.', tip:'If a ₹100 pizza earns ₹10/year, P/E = 10.', range:'Good range: 15–25' },
    { term:'EPS',        front:'EPS',        back:'Earnings Per Share. Net profit ÷ total shares. How much the company earns per share.', tip:'Your "cut" of the profit if you own one share.', range:'Higher is generally better' },
    { term:'Book Value', front:'Book Value', back:'What the company is worth on paper: assets minus liabilities.', tip:'Like the net worth of the company if it sold everything today.', range:'Compare with price for value clues' },
  ],
  risk: [
    { term:'Beta',       front:'Beta',       back:'How much the stock moves compared to the market. Beta 1 = moves with market.', tip:'High beta = roller-coaster. Low beta = steady.', range:'< 1 = low risk · > 1 = high risk' },
    { term:'Volatility', front:'Volatility', back:'How wildly the price swings up and down over time.', tip:'A calm lake vs a stormy sea.', range:'Lower is generally safer' },
  ],
  growth: [
    { term:'ROE',        front:'ROE',        back:'Return on Equity. How efficiently the company uses your money to generate profit.', tip:'If you give ₹100 and get ₹15 back yearly, ROE = 15%.', range:'Good: >15%' },
    { term:'Revenue Growth', front:'Revenue Growth', back:'How fast the company\'s sales are increasing year over year.', tip:'Are more people buying what they sell?', range:'Healthy: >10% YoY' },
  ],
}

export default function FlashcardsPage() {
  const { deck = 'valuation' } = useParams()
  const navigate = useNavigate()
  const { addXp, logTermLearned } = useProgress()
  const cards = DECKS[deck] ?? DECKS.valuation
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState(0)

  const card = cards[index]

  function respond(knew: boolean) {
    if (knew) {
      setDone(d => d + 1)
      addXp(10)
      logTermLearned()
    }
    if (index + 1 < cards.length) { setIndex(i => i + 1); setFlipped(false) }
    else navigate('/learn')
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-6 fade-in">
          <button onClick={() => navigate('/learn')} className="text-white/40 hover:text-white text-sm transition-colors">← Back</button>
          <div className="text-center">
            <p className="text-white/50 text-xs uppercase tracking-widest" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              {deck.charAt(0).toUpperCase()+deck.slice(1)} Deck
            </p>
            <p className="text-white/30 text-xs mt-0.5">{index+1} / {cards.length}</p>
          </div>
          <span className="text-[#00FF87] text-sm font-bold font-mono-data">{done} ✓</span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 rounded-full mb-8 overflow-hidden fade-in" style={{ background:'rgba(255,255,255,0.08)' }}>
          <div className="h-full rounded-full transition-all duration-500" style={{ width:`${((index)/cards.length)*100}%`, background:'linear-gradient(90deg,#00FF87,#00C2FF)' }}/>
        </div>

        {/* Card */}
        <div className="relative h-64 mb-6 fade-in" style={{ perspective:'1000px', animationDelay:'0.1s' }}>
          <div className="w-full h-full transition-all duration-500 relative" style={{ transformStyle:'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
            {/* Front */}
            <div className="absolute inset-0 glass-card flex flex-col items-center justify-center cursor-pointer select-none"
              style={{ backfaceVisibility:'hidden', border:'1px solid rgba(255,255,255,0.12)' }}
              onClick={() => setFlipped(true)}>
              <p className="text-white font-bold text-4xl mb-4 text-center" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>
                {card.front}
              </p>
              <p className="text-white/30 text-sm animate-pulse">Tap to flip 👆</p>
            </div>
            {/* Back */}
            <div className="absolute inset-0 glass-card p-8 flex flex-col justify-between"
              style={{ backfaceVisibility:'hidden', transform:'rotateY(180deg)', border:'1px solid rgba(0,255,135,0.2)' }}>
              <div>
                <p className="text-[#00FF87] text-xs font-bold uppercase tracking-widest mb-3" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{card.term}</p>
                <p className="text-white font-medium text-base leading-relaxed mb-3">{card.back}</p>
                <p className="text-white/50 text-sm"><span className="text-[#FFB800]">💡 Think of it: </span>{card.tip}</p>
              </div>
              <p className="text-white/30 text-xs"><span className="text-[#00C2FF]">📊 </span>{card.range}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        {flipped && (
          <div className="flex gap-4 fade-in">
            <button onClick={() => respond(false)}
              className="flex-1 py-3.5 rounded-2xl font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ fontFamily:"'Space Grotesk',sans-serif", background:'rgba(255,77,77,0.1)', border:'1px solid rgba(255,77,77,0.25)', color:'#FF4D4D' }}>
              😕 Unsure
            </button>
            <button onClick={() => respond(true)}
              className="flex-1 py-3.5 rounded-2xl font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ fontFamily:"'Space Grotesk',sans-serif", background:'rgba(0,255,135,0.12)', border:'1px solid rgba(0,255,135,0.3)', color:'#00FF87' }}>
              ✅ Got it +10 XP
            </button>
          </div>
        )}
      </div>
    </Layout>
  )
}
