import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, TrendingUp, TrendingDown } from 'lucide-react'
import { useLiveQuotes, formatPercent } from '../hooks/useLiveQuotes'

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85'

const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85'

const SPOTLIGHT_R = 260

/* ─── Reveal Layer ─────────────────────────────────────────────── */
function RevealLayer({ image, cursorX, cursorY }: { image: string; cursorX: number; cursorY: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const onResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const reveal = revealRef.current
    if (!canvas || !reveal) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const g = ctx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, SPOTLIGHT_R)
    g.addColorStop(0,    'rgba(255,255,255,1)')
    g.addColorStop(0.4,  'rgba(255,255,255,1)')
    g.addColorStop(0.6,  'rgba(255,255,255,0.75)')
    g.addColorStop(0.75, 'rgba(255,255,255,0.4)')
    g.addColorStop(0.88, 'rgba(255,255,255,0.12)')
    g.addColorStop(1,    'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cursorX, cursorY, SPOTLIGHT_R, 0, Math.PI * 2)
    ctx.fill()
    const url = canvas.toDataURL()
    const s = reveal.style as CSSStyleDeclaration & Record<string, string>
    s.maskImage = `url(${url})`
    s.webkitMaskImage = `url(${url})`
    s.maskSize = '100% 100%'
    s.webkitMaskSize = '100% 100%'
  }, [cursorX, cursorY])

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ display: 'none' }} />
      <div ref={revealRef} className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
        style={{ backgroundImage: `url('${image}')` }} />
    </>
  )
}

/* ─── Data ─────────────────────────────────────────────────────── */
// Fallback shown until live quotes arrive (or if the bridge is offline).
const tickers = [
  { sym: 'RELIANCE', val: '+2.1%', up: true },
  { sym: 'TCS',      val: '−0.8%', up: false },
  { sym: 'ZOMATO',   val: '+5.3%', up: true },
  { sym: 'INFY',     val: '+1.2%', up: true },
  { sym: 'HDFC',     val: '+0.4%', up: true },
  { sym: 'WIPRO',    val: '−1.1%', up: false },
]

const NAV = ['Home', 'Learn', 'Charts', 'Leaderboard', 'Plans']

/* ─── Hero Section ─────────────────────────────────────────────── */
export default function HeroSection() {
  const mouseRef  = useRef({ x: -999, y: -999 })
  const smoothRef = useRef({ x: -999, y: -999 })
  const rafRef    = useRef<number>(0)
  const [cursor, setCursor] = useState({ x: -999, y: -999 })
  const [mobileOpen, setMobileOpen] = useState(false)

  // Live ticker strip — falls back to the static values until quotes arrive.
  const { quotes } = useLiveQuotes(tickers.map(t => t.sym))
  const liveTickers = tickers.map(t => {
    const q = quotes[t.sym]
    return q ? { sym: t.sym, val: formatPercent(q.changePercent), up: q.changePercent >= 0 } : t
  })

  useEffect(() => {
    const onMove = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', onMove)
    const loop = () => {
      smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * 0.1
      smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * 0.1
      setCursor({ x: smoothRef.current.x, y: smoothRef.current.y })
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(rafRef.current) }
  }, [])

  return (
    <div className="min-h-screen bg-[#0D0D1A]" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ══ NAV ══════════════════════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-[100] h-[72px] flex items-center px-6 sm:px-8 lg:px-12">

        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <img src="/logo.png" alt="StockSense" width={32} height={32} className="rounded-lg" />
          <span className="text-white font-bold text-xl tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.03em' }}>
            StockSense
          </span>
        </div>

        {/* Center pill — desktop */}
        <div className="hidden lg:flex flex-1 justify-center">
          <div className="flex items-center gap-2 rounded-full"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(16px)', padding: '6px 10px' }}>
            {NAV.map((item, i) => (
              <button key={item}
                className="rounded-full text-sm font-semibold transition-all duration-200"
                style={{
                  padding: '9px 28px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: '0.01em',
                  background: i === 0 ? '#ffffff' : 'transparent',
                  color: i === 0 ? '#0D0D1A' : 'rgba(255,255,255,0.6)',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { if (i !== 0) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)' } }}
                onMouseLeave={e => { if (i !== 0) { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.background = 'transparent' } }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Right — desktop sign-up */}
        <div className="hidden lg:flex shrink-0 ml-auto">
          <Link to="/onboarding"
            className="font-bold text-sm rounded-full transition-all duration-200 hover:scale-[1.04] active:scale-95"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              background: '#00FF87',
              color: '#0D0D1A',
              padding: '10px 28px',
              boxShadow: '0 0 24px rgba(0,255,135,0.3)',
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            Sign Up Free
          </Link>
        </div>

        {/* Tablet: compact links */}
        <div className="hidden md:flex lg:hidden flex-1 justify-end items-center gap-1 ml-6">
          {NAV.map((item, i) => (
            <button key={item}
              className="px-4 py-2 rounded-full text-xs font-semibold transition-all"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: i === 0 ? 'rgba(255,255,255,0.15)' : 'transparent',
                color: i === 0 ? '#fff' : 'rgba(255,255,255,0.55)',
              }}>
              {item}
            </button>
          ))}
          <button className="ml-3 font-bold text-xs rounded-full"
            style={{ fontFamily: "'Space Grotesk', sans-serif", background: '#00FF87', color: '#0D0D1A', padding: '9px 22px', whiteSpace: 'nowrap' }}>
            Sign Up
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden ml-auto flex items-center justify-center w-10 h-10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all"
          onClick={() => setMobileOpen(v => !v)}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-3 pt-20"
          style={{ background: 'rgba(13,13,26,0.97)', backdropFilter: 'blur(20px)' }}>
          {NAV.map((item, i) => (
            <button key={item} onClick={() => setMobileOpen(false)}
              className="text-2xl py-3 px-8 rounded-2xl font-bold transition-all w-56 text-center"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: '-0.03em',
                background: i === 0 ? 'rgba(0,255,135,0.1)' : 'transparent',
                color: i === 0 ? '#00FF87' : 'rgba(255,255,255,0.75)',
              }}>
              {item}
            </button>
          ))}
          <button className="mt-6 font-bold text-base rounded-full"
            style={{ fontFamily: "'Space Grotesk', sans-serif", background: '#00FF87', color: '#0D0D1A', padding: '14px 48px' }}
            onClick={() => setMobileOpen(false)}>
            Sign Up Free
          </button>
        </div>
      )}

      {/* ══ HERO ════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden" style={{ height: '100dvh', background: '#0D0D1A' }}>

        {/* Base image */}
        <div className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom"
          style={{ backgroundImage: `url('${BG_IMAGE_1}')` }} />

        {/* Gradient overlay */}
        <div className="absolute inset-0 z-20 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(13,13,26,0.55) 0%, rgba(13,13,26,0.15) 40%, rgba(13,13,26,0.65) 100%)' }} />

        {/* Spotlight reveal */}
        <RevealLayer image={BG_IMAGE_2} cursorX={cursor.x} cursorY={cursor.y} />

        {/* ── Heading ── */}
        <div className="absolute left-0 right-0 z-50 flex flex-col items-center text-center px-5 pointer-events-none"
          style={{ top: '27%', transform: 'translateY(-50%)' }}>
          <h1 className="m-0 leading-[0.9]" style={{ color: '#fff' }}>
            <span className="block font-bold hero-anim hero-reveal"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.8rem, 8vw, 6.5rem)', letterSpacing: '-0.055em', animationDelay: '0.25s' }}>
              Learn stocks
            </span>
            <span className="block font-bold hero-anim hero-reveal"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.8rem, 8vw, 6.5rem)', letterSpacing: '-0.07em', animationDelay: '0.42s', marginTop: '-0.06em' }}>
              <span style={{ color: '#00FF87' }}>one level</span>
              {' '}at a time
            </span>
          </h1>
        </div>

        {/* ── Ticker strip ── */}
        <div className="absolute left-0 right-0 z-50 flex justify-center px-4 pointer-events-none hero-anim hero-fade"
          style={{ top: '55%', animationDelay: '0.6s' }}>
          <div className="flex items-center gap-3 sm:gap-5 rounded-full px-5 sm:px-7 py-2.5 overflow-x-auto no-scrollbar"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', flexWrap: 'nowrap', maxWidth: '90vw' }}>
            {liveTickers.map(t => (
              <span key={t.sym} className="flex items-center gap-1.5 shrink-0">
                {t.up ? <TrendingUp size={10} color="#00FF87" /> : <TrendingDown size={10} color="#FF4D4D" />}
                <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '11px', fontWeight: 500, whiteSpace: 'nowrap' }}>{t.sym}</span>
                <span className="font-mono-data font-bold"
                  style={{ color: t.up ? '#00FF87' : '#FF4D4D', fontSize: '11px', whiteSpace: 'nowrap' }}>{t.val}</span>
              </span>
            ))}
          </div>
        </div>

        {/* ══ BOTTOM-LEFT — editorial copy ════════════════════════ */}
        <div className="absolute bottom-10 sm:bottom-14 left-6 sm:left-10 md:left-14 z-50 hidden sm:flex flex-col gap-4 max-w-[260px] hero-anim hero-fade"
          style={{ animationDelay: '0.7s' }}>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-[#00FF87]" />
            <span className="text-[#00FF87] text-[10px] font-bold uppercase tracking-[0.18em]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Why StockSense
            </span>
          </div>
          <p className="text-white font-bold text-xl leading-tight m-0"
            style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.03em' }}>
            Zero jargon.<br />Maximum insight.
          </p>
          <p className="text-white/50 text-sm leading-relaxed m-0">
            Built for curious teenagers — learn to read markets one bite-sized lesson at a time, with streaks and badges that keep you going.
          </p>
        </div>

        {/* ══ RIGHT PANEL — CTA block ═══════════════════════════════ */}
        <div className="absolute z-50 hidden lg:flex flex-col gap-3 hero-anim hero-fade"
          style={{
            bottom: '40px',
            right: '2.5rem',
            width: '230px',
            animationDelay: '0.85s',
          }}>

          <div className="flex flex-col gap-3">
            <div className="h-px bg-white/10" />
            <div className="flex items-center gap-1.5">
              <div className="w-1 h-1 rounded-full bg-[#00C2FF] shrink-0" />
              <span className="text-[#00C2FF] text-[10px] font-bold uppercase tracking-[0.15em]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Interactive Charts
              </span>
            </div>
            <p className="text-white/45 text-[11px] leading-relaxed m-0">
              Peel back real charts — trace P/E ratios and momentum the way your parents never explained.
            </p>
            <div className="flex items-center justify-between">
              {[['10K+', 'Users'], ['50+', 'Lessons'], ['4.9★', 'Rating']].map(([num, label]) => (
                <div key={label} className="flex flex-col items-center">
                  <span className="text-white font-bold text-sm leading-tight"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.04em' }}>{num}</span>
                  <span className="text-white/35 text-[9px]">{label}</span>
                </div>
              ))}
            </div>
            <Link to="/onboarding"
              className="w-full font-bold text-sm rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-95 text-center block"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: '#00FF87',
                color: '#0D0D1A',
                padding: '12px 0',
                boxShadow: '0 0 24px rgba(0,255,135,0.35)',
              }}>
              Start Learning →
            </Link>
          </div>
        </div>

        {/* Mobile CTA button (no cards) */}
        <div className="absolute bottom-10 right-6 z-50 lg:hidden hero-anim hero-fade" style={{ animationDelay: '0.85s' }}>
          <Link to="/onboarding" className="font-bold text-sm rounded-full block"
            style={{ fontFamily: "'Space Grotesk', sans-serif", background: '#00FF87', color: '#0D0D1A', padding: '13px 32px', boxShadow: '0 0 24px rgba(0,255,135,0.3)' }}>
            Start Learning →
          </Link>
        </div>

      </section>
    </div>
  )
}
