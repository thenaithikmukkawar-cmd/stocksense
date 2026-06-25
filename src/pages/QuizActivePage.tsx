import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useProgress } from '../store/progress'

const QUESTIONS = [
  { q:'A company has a P/E of 80. What does this likely mean?',    options:['The stock is very cheap','Investors expect high future growth','The company is losing money','The stock just crashed'],       answer:1, xp:10 },
  { q:'What does "market cap" mean?',                              options:['Daily trading volume','Total debt of a company','Price × total shares','Revenue minus expenses'],                           answer:2, xp:10 },
  { q:'A beta of 1.5 means the stock…',                           options:['Is less volatile than the market','Moves 50% more than the market','Pays a 1.5% dividend','Has 1.5x the earnings growth'], answer:1, xp:15 },
  { q:'Which P/E range is considered healthy for most companies?', options:['5–10','15–25','50–80','100+'],                                                                                              answer:1, xp:10 },
  { q:'EPS stands for…',                                          options:['Equity Price Score','Earnings Per Share','Expected Profit Surge','Exchange Price Standard'],                                 answer:1, xp:10 },
]

const TIMER = 15

export default function QuizActivePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addXp, logQuizDone } = useProgress()
  const [qi, setQi] = useState(0)
  const [chosen, setChosen] = useState<number|null>(null)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(TIMER)
  const [done, setDone] = useState(false)
  const awarded = useRef(false)

  const q = QUESTIONS[qi]

  useEffect(() => {
    if (done && !awarded.current) {
      awarded.current = true
      if (score > 0) addXp(score)
      logQuizDone()
    }
    if (!done) awarded.current = false
  }, [done])

  useEffect(() => {
    if (chosen !== null || done) return
    const t = setInterval(() => {
      setTime(s => {
        if (s <= 1) { clearInterval(t); setChosen(-1); return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [qi, chosen, done])

  function pick(i: number) {
    if (chosen !== null) return
    setChosen(i)
    if (i === q.answer) setScore(s => s + q.xp)
    setTimeout(() => {
      if (qi + 1 < QUESTIONS.length) { setQi(n => n+1); setChosen(null); setTime(TIMER) }
      else setDone(true)
    }, 1200)
  }

  if (done) return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="glass-card p-10 max-w-md w-full text-center bounce-in"
          style={{ border:'1px solid rgba(0,255,135,0.3)' }}>
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="text-white font-bold text-3xl mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Quiz Complete!</h2>
          <p className="text-white/50 text-sm mb-6">You answered {QUESTIONS.length} questions</p>
          <div className="text-5xl font-bold mb-1 font-mono-data" style={{ color:'#00FF87' }}>{score} XP</div>
          <p className="text-white/30 text-sm mb-8">earned this round</p>
          <div className="flex gap-3">
            <button onClick={() => { setQi(0); setChosen(null); setTime(TIMER); setScore(0); setDone(false) }}
              className="flex-1 py-3 rounded-2xl font-bold text-sm transition-all hover:scale-[1.02]"
              style={{ fontFamily:"'Space Grotesk',sans-serif", background:'rgba(255,255,255,0.08)', color:'white' }}>
              Play Again
            </button>
            <button onClick={() => navigate('/dashboard')}
              className="flex-1 py-3 rounded-2xl font-bold text-sm transition-all hover:scale-[1.02]"
              style={{ fontFamily:"'Space Grotesk',sans-serif", background:'#00FF87', color:'#0D0D1A' }}>
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </Layout>
  )

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-4 fade-in">
          <span className="text-white/50 text-sm">Question {qi+1} of {QUESTIONS.length}</span>
          <span className="text-[#00FF87] font-bold text-sm font-mono-data">{score} XP</span>
        </div>

        {/* Timer bar */}
        <div className="w-full h-1.5 rounded-full mb-8 overflow-hidden fade-in" style={{ background:'rgba(255,255,255,0.08)' }}>
          <div className="h-full rounded-full transition-all duration-1000"
            style={{ width:`${(time/TIMER)*100}%`, background: time > 8 ? '#00FF87' : time > 4 ? '#FFB800' : '#FF4D4D' }}/>
        </div>

        {/* Question */}
        <div className="glass-card p-8 mb-6 fade-in" key={qi} style={{ animationDelay:'0.05s' }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/30 text-xs uppercase tracking-widest" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              {id?.toUpperCase()} MODE
            </span>
            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm font-mono-data"
              style={{ background: time > 8 ? 'rgba(0,255,135,0.15)' : 'rgba(255,77,77,0.15)', color: time > 8 ? '#00FF87' : '#FF4D4D' }}>
              {time}
            </div>
          </div>
          <p className="text-white font-semibold text-xl leading-snug" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>"{q.q}"</p>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-3 fade-in" style={{ animationDelay:'0.1s' }}>
          {q.options.map((opt, i) => {
            const isChosen = chosen === i
            const isCorrect = i === q.answer
            const answered = chosen !== null
            let bg = 'rgba(255,255,255,0.04)', border = 'rgba(255,255,255,0.1)', color = 'rgba(255,255,255,0.8)'
            if (answered && isCorrect) { bg='rgba(0,255,135,0.12)'; border='#00FF87'; color='#00FF87' }
            else if (answered && isChosen) { bg='rgba(255,77,77,0.12)'; border='#FF4D4D'; color='#FF4D4D' }
            return (
              <button key={i} disabled={answered} onClick={() => pick(i)}
                className="text-left px-6 py-4 rounded-2xl font-medium text-sm transition-all hover:scale-[1.01] active:scale-[0.99]"
                style={{ background:bg, border:`1px solid ${border}`, color, fontFamily:"'Inter',sans-serif" }}>
                <span className="font-bold mr-3" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{String.fromCharCode(65+i)}</span>{opt}
                {answered && isCorrect && <span className="ml-auto float-right">✓</span>}
              </button>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}
