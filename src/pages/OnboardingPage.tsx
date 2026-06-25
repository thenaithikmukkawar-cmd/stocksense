import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const STEPS = [
  {
    q: "What's your vibe with money right now?",
    sub: "Hey, let's get to know you 👋",
    options: [
      { emoji: '🤷', text: "Literally have no idea what investing is" },
      { emoji: '📱', text: "I've heard of stocks but never looked at one" },
      { emoji: '📈', text: "I've checked a stock chart once or twice" },
      { emoji: '🧠', text: "I know some terms, want to go deeper" },
    ],
  },
  {
    q: "What's your main goal?",
    sub: "Why are you here?",
    options: [
      { emoji: '🎯', text: "Understand what adults are talking about" },
      { emoji: '💸', text: "Learn so I can invest when I'm older" },
      { emoji: '🏆', text: "Beat my friends on the leaderboard" },
      { emoji: '📚', text: "School project / assignment" },
    ],
  },
  {
    q: "How do you want to learn?",
    sub: "How much time can you give?",
    options: [
      { emoji: '⚡', text: "5 mins a day — quick bursts" },
      { emoji: '🔥', text: "15 mins a day — I'm serious" },
      { emoji: '🚀', text: "Whenever I feel like it — no pressure" },
    ],
  },
]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const navigate = useNavigate()

  const current = STEPS[step]

  function choose(i: number) {
    setSelected(i)
    setTimeout(() => {
      const next = [...answers, i]
      if (step < STEPS.length - 1) {
        setAnswers(next)
        setStep(s => s + 1)
        setSelected(null)
      } else {
        navigate('/dashboard')
      }
    }, 340)
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center px-6 py-6 overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#0D0D1A 0%,#0D1A14 100%)' }}>

      {/* Logo */}
      <div className="flex items-center gap-2.5 mb-5 shrink-0">
        <img src="/logo.png" alt="StockSense" width={28} height={28} className="rounded-lg" />
        <span className="text-white font-bold text-lg" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.02em' }}>StockSense</span>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mb-5 shrink-0">
        {STEPS.map((_, i) => (
          <div key={i} className="h-1.5 rounded-full transition-all duration-500"
            style={{ width: i === step ? 36 : 8, background: i <= step ? '#00FF87' : 'rgba(255,255,255,0.15)' }} />
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-2xl glass-card px-8 sm:px-10 py-7 slide-up shrink-0" key={step}
        style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <p className="text-[#00FF87] text-xs font-bold uppercase tracking-[0.2em] mb-2 text-center"
          style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
          Question {step + 1} of {STEPS.length}
        </p>
        <p className="text-white/45 text-sm text-center mb-1.5">{current.sub}</p>
        <h2 className="text-white font-bold text-2xl md:text-3xl text-center mb-6 leading-tight"
          style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>
          {current.q}
        </h2>

        <div className="flex flex-col gap-2.5">
          {current.options.map((opt, i) => (
            <button key={i} onClick={() => choose(i)}
              className="flex items-center gap-4 px-5 py-3.5 rounded-2xl text-left transition-all duration-200 hover:scale-[1.015] active:scale-[0.98]"
              style={{
                background: selected === i ? 'rgba(0,255,135,0.15)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${selected === i ? '#00FF87' : 'rgba(255,255,255,0.1)'}`,
              }}>
              <span className="text-2xl w-8 text-center shrink-0">{opt.emoji}</span>
              <span className="text-white/85 text-sm font-medium">{opt.text}</span>
              {selected === i && <span className="ml-auto text-[#00FF87] text-lg shrink-0">✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
