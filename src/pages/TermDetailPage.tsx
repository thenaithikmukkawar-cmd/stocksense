import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useState } from 'react'

const TERMS: Record<string, {
  term: string; deck: string; definition: string; analogy: string;
  why: string; good: string; bad: string; example: string;
  quiz: { q: string; options: string[]; answer: number }[]
}> = {
  'pe-ratio': {
    term: 'P/E Ratio', deck: 'Valuation',
    definition: 'Price-to-Earnings ratio = Share price ÷ Earnings per share. It tells you how much investors pay for every ₹1 of profit the company makes.',
    analogy: 'If a chai stall earns ₹10 a day and someone offers ₹150 to buy it, the P/E is 15 — you pay 15 days worth of earnings upfront.',
    why: 'A high P/E means investors expect big future growth. A low P/E can mean the stock is cheap — or the company is struggling.',
    good: 'P/E of 15–25 for most stable companies',
    bad: 'P/E above 60 = very expensive, risky bet on future growth',
    example: 'ZOMATO P/E ≈ 80 — investors expect massive future profits, but right now it barely earns.',
    quiz: [
      { q: 'A P/E of 80 likely means…', options: ['The stock is very cheap','Investors expect high future growth','The company is losing money','The stock just crashed'], answer: 1 },
      { q: 'P/E stands for…', options: ['Profit to Equity','Price to Earnings','Performance to Expenses','Profit to Expenses'], answer: 1 },
    ],
  },
  'market-cap': {
    term: 'Market Cap', deck: 'Basics',
    definition: 'Market Capitalisation = Share price × Total number of shares. It\'s the total dollar value of a company\'s outstanding shares.',
    analogy: 'If a school canteen has 1,000 shares and each costs ₹50, the market cap is ₹50,000 — that\'s what you\'d pay to buy the whole canteen.',
    why: 'Market cap tells you the size of a company. Bigger isn\'t always better — small caps can grow faster.',
    good: 'Large-cap (>₹20,000 Cr) = stable and safe',
    bad: 'Micro-cap (<₹500 Cr) = risky but high-growth potential',
    example: 'TCS has a market cap of ~₹13 Lakh Crore — one of India\'s most valuable companies.',
    quiz: [
      { q: 'Market cap is calculated by…', options: ['Price ÷ Earnings','Price × Total shares','Revenue − Expenses','Assets − Liabilities'], answer: 1 },
      { q: 'A "large-cap" company in India means…', options: ['More than ₹20,000 Cr market cap','More than ₹500 Cr revenue','More than 10,000 employees','Listed on NSE for 10+ years'], answer: 0 },
    ],
  },
}

const FALLBACK = TERMS['pe-ratio']

export default function TermDetailPage() {
  const { id = 'pe-ratio' } = useParams()
  const navigate = useNavigate()
  const data = TERMS[id] ?? FALLBACK
  const [quizAnswers, setQuizAnswers] = useState<(number|null)[]>(data.quiz.map(() => null))

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-6 py-10">
        <button onClick={() => navigate('/learn')} className="text-white/40 hover:text-white text-sm mb-6 block transition-colors fade-in">
          ← Back to Learn
        </button>

        {/* Header */}
        <div className="glass-card p-8 mb-6 fade-in" style={{ border:'1px solid rgba(0,255,135,0.2)' }}>
          <p className="text-[#00FF87] text-xs font-bold uppercase tracking-widest mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{data.deck}</p>
          <h1 className="text-white font-bold text-4xl mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.05em' }}>{data.term}</h1>
          <p className="text-white/75 text-base leading-relaxed">{data.definition}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Analogy */}
          <div className="glass-card p-5 fade-in" style={{ animationDelay:'0.1s' }}>
            <p className="text-[#FFB800] text-xs font-bold uppercase tracking-widest mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>💡 Think of it like</p>
            <p className="text-white/70 text-sm leading-relaxed">{data.analogy}</p>
          </div>
          {/* Why it matters */}
          <div className="glass-card p-5 fade-in" style={{ animationDelay:'0.15s' }}>
            <p className="text-[#00C2FF] text-xs font-bold uppercase tracking-widest mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>📌 Why it matters</p>
            <p className="text-white/70 text-sm leading-relaxed">{data.why}</p>
          </div>
        </div>

        {/* Good vs Bad */}
        <div className="glass-card p-5 mb-4 fade-in" style={{ animationDelay:'0.2s' }}>
          <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-3" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>What's good vs bad?</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 p-3 rounded-xl" style={{ background:'rgba(57,211,83,0.08)', border:'1px solid rgba(57,211,83,0.2)' }}>
              <span className="text-[#39D353] font-bold text-sm">✅ Good — </span>
              <span className="text-white/65 text-sm">{data.good}</span>
            </div>
            <div className="flex-1 p-3 rounded-xl" style={{ background:'rgba(255,77,77,0.08)', border:'1px solid rgba(255,77,77,0.2)' }}>
              <span className="text-[#FF4D4D] font-bold text-sm">⚠️ Watch out — </span>
              <span className="text-white/65 text-sm">{data.bad}</span>
            </div>
          </div>
        </div>

        {/* Real example */}
        <div className="glass-card p-5 mb-8 fade-in" style={{ animationDelay:'0.25s', border:'1px solid rgba(123,47,190,0.2)' }}>
          <p className="text-[#c084fc] text-xs font-bold uppercase tracking-widest mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>🇮🇳 Real Indian Example</p>
          <p className="text-white/75 text-sm leading-relaxed">{data.example}</p>
        </div>

        {/* Mini quiz */}
        <div className="fade-in" style={{ animationDelay:'0.3s' }}>
          <h2 className="text-white font-bold text-lg mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>🎯 Quick Check</h2>
          <div className="flex flex-col gap-5">
            {data.quiz.map((q, qi) => (
              <div key={qi} className="glass-card p-5">
                <p className="text-white font-semibold text-sm mb-3">{q.q}</p>
                <div className="flex flex-col gap-2">
                  {q.options.map((opt, oi) => {
                    const answered = quizAnswers[qi] !== null
                    const isChosen = quizAnswers[qi] === oi
                    const isCorrect = oi === q.answer
                    let bg = 'rgba(255,255,255,0.04)'
                    let border = 'rgba(255,255,255,0.08)'
                    let color = 'rgba(255,255,255,0.7)'
                    if (answered && isCorrect) { bg='rgba(0,255,135,0.1)'; border='rgba(0,255,135,0.3)'; color='#00FF87' }
                    else if (answered && isChosen) { bg='rgba(255,77,77,0.1)'; border='rgba(255,77,77,0.3)'; color='#FF4D4D' }
                    return (
                      <button key={oi} disabled={answered}
                        onClick={() => setQuizAnswers(a => { const n=[...a]; n[qi]=oi; return n })}
                        className="text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all"
                        style={{ background:bg, border:`1px solid ${border}`, color }}>
                        {String.fromCharCode(65+oi)}) {opt}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
