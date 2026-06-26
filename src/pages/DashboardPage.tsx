import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { TrendingUp, TrendingDown, Flame, Zap, Trophy, BookOpen, BarChart2 } from 'lucide-react'
import { useProgress } from '../store/progress'
import { GLOBAL_OTHERS, withRanks } from './LeaderboardPage'
import { useLiveQuotes, formatINR, formatPercent } from '../hooks/useLiveQuotes'

const TICKERS = [
  { sym:'RELIANCE', price:'₹2,847', chg:'+2.1%', up:true },
  { sym:'TCS',      price:'₹3,612', chg:'-0.8%', up:false },
  { sym:'ZOMATO',   price:'₹245',   chg:'+5.3%', up:true },
  { sym:'INFY',     price:'₹1,489', chg:'+1.2%', up:true },
  { sym:'WIPRO',    price:'₹456',   chg:'-1.1%', up:false },
  { sym:'HDFC',     price:'₹1,672', chg:'+0.4%', up:true },
  { sym:'NIFTY50',  price:'₹23,450',chg:'+0.7%', up:true },
  { sym:'TATA',     price:'₹892',   chg:'+3.1%', up:true },
]

const QUIZ_Q = { q:'What does P/E ratio measure?', options:['Price to Earnings','Profit to Expenses','Price to Equity','Performance Evaluation'] }

export default function DashboardPage() {
  const { streak, xp, levelInfo } = useProgress()
  const { quotes, isLive } = useLiveQuotes(TICKERS.map(t => t.sym))
  const liveTickers = TICKERS.map(t => {
    const q = quotes[t.sym]
    return q
      ? { sym: t.sym, price: formatINR(q.price), chg: formatPercent(q.changePercent), up: q.changePercent >= 0 }
      : t
  })
  const ranked = withRanks(GLOBAL_OTHERS, { name: 'You', xp, streak, level: levelInfo.title })
  const youRow = ranked.find(u => u.isYou)!
  const leaderboardPeek = ranked[0].isYou || ranked[1].isYou || ranked[2].isYou
    ? ranked.slice(0, 3)
    : [...ranked.slice(0, 3), youRow]
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">

        {/* Greeting row */}
        <div className="flex items-center justify-between mb-8 fade-in">
          <div>
            <h1 className="text-white font-bold text-3xl mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>
              Hey Naithik 👋
            </h1>
            <p className="text-white/50 text-sm">Ready to level up today?</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ background:'rgba(255,184,0,0.1)', border:'1px solid rgba(255,184,0,0.2)' }}>
              <Flame size={16} className="text-[#FFB800]"/>
              <span className="text-[#FFB800] font-bold text-sm" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{streak}-day streak</span>
            </div>
          </div>
        </div>

        {/* XP Bar */}
        <div className="glass-card p-5 mb-6 fade-in" style={{ animationDelay:'0.1s' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-[#00FF87]"/>
              <span className="text-white font-semibold text-sm" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Level {levelInfo.level} · {levelInfo.title}</span>
            </div>
            <span className="text-white/40 text-xs font-mono-data">{xp} XP</span>
          </div>
          <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.08)' }}>
            <div className="h-full rounded-full transition-all duration-500" style={{ width:`${levelInfo.pct}%`, background:'linear-gradient(90deg,#00FF87,#00C2FF)', boxShadow:'0 0 12px rgba(0,255,135,0.4)' }}/>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-white/30 text-xs">{levelInfo.nextTitle} at {levelInfo.nextThresholdXp} XP</span>
            <span className="text-[#00FF87] text-xs font-bold">{levelInfo.pct}%</span>
          </div>
        </div>

        {/* Today's Mission */}
        <h2 className="text-white font-bold text-lg mb-4 fade-in" style={{ fontFamily:"'Space Grotesk',sans-serif", animationDelay:'0.15s' }}>
          📅 Today's Mission
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 fade-in" style={{ animationDelay:'0.2s' }}>
          <Link to="/learn" className="glass-card glass-card-hover p-6 flex items-center gap-5 group"
            style={{ border:'1px solid rgba(0,255,135,0.2)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background:'rgba(0,255,135,0.15)' }}>
              <BookOpen size={24} className="text-[#00FF87]"/>
            </div>
            <div>
              <p className="text-[#00FF87] text-xs font-bold uppercase tracking-widest mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Learn Terms</p>
              <p className="text-white font-bold text-lg leading-tight" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Flashcard Arena</p>
              <p className="text-white/50 text-xs mt-1">8 cards · Valuation deck</p>
            </div>
            <span className="ml-auto text-white/30 group-hover:text-[#00FF87] text-xl transition-colors">→</span>
          </Link>

          <Link to="/charts" className="glass-card glass-card-hover p-6 flex items-center gap-5 group"
            style={{ border:'1px solid rgba(0,194,255,0.2)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background:'rgba(0,194,255,0.15)' }}>
              <BarChart2 size={24} className="text-[#00C2FF]"/>
            </div>
            <div>
              <p className="text-[#00C2FF] text-xs font-bold uppercase tracking-widest mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Explore Charts</p>
              <p className="text-white font-bold text-lg leading-tight" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Chart Explorer</p>
              <p className="text-white/50 text-xs mt-1">Pick a company, read the signals</p>
            </div>
            <span className="ml-auto text-white/30 group-hover:text-[#00C2FF] text-xl transition-colors">→</span>
          </Link>
        </div>

        {/* Bottom 3-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Trending Stocks */}
          <div className="lg:col-span-2 glass-card p-5 fade-in" style={{ animationDelay:'0.25s' }}>
            <h3 className="text-white font-bold mb-4 flex items-center gap-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              📊 Trending Stocks Today
              {isLive && (
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#00FF87]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00FF87] animate-pulse"/> Live
                </span>
              )}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {liveTickers.map(t => (
                <Link key={t.sym} to={`/charts/${t.sym}`}
                  className="p-3 rounded-xl transition-all hover:scale-[1.03]"
                  style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)' }}>
                  <p className="text-white/60 text-xs mb-1">{t.sym}</p>
                  <p className="text-white font-bold text-sm font-mono-data">{t.price}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {t.up ? <TrendingUp size={10} color="#00FF87"/> : <TrendingDown size={10} color="#FF4D4D"/>}
                    <span className="text-xs font-bold font-mono-data" style={{ color: t.up ? '#00FF87' : '#FF4D4D' }}>{t.chg}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">

            {/* Leaderboard peek */}
            <div className="glass-card p-5 fade-in" style={{ animationDelay:'0.3s' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-bold flex items-center gap-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                  <Trophy size={16} className="text-[#FFB800]"/> Leaderboard
                </h3>
                <Link to="/leaderboard" className="text-[#00FF87] text-xs font-semibold hover:underline">See all</Link>
              </div>
              <div className="space-y-2">
                {leaderboardPeek.map(u => (
                  <div key={u.rank} className="flex items-center gap-3 py-1.5 px-2 rounded-xl"
                    style={{ background: u.isYou ? 'rgba(0,255,135,0.08)' : 'transparent', border: u.isYou ? '1px solid rgba(0,255,135,0.15)' : '1px solid transparent' }}>
                    <span className="text-base w-6 text-center">{u.isYou ? '→' : u.icon}</span>
                    <span className={`text-sm font-medium flex-1 ${u.isYou ? 'text-[#00FF87]' : 'text-white/80'}`}>{u.name}</span>
                    <span className="text-white/40 text-xs font-mono-data">{u.xp.toLocaleString()} XP</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quiz of day */}
            <div className="glass-card p-5 fade-in" style={{ animationDelay:'0.35s', border:'1px solid rgba(123,47,190,0.25)' }}>
              <p className="text-[#c084fc] text-xs font-bold uppercase tracking-widest mb-3" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>🎯 Quiz of the Day</p>
              <p className="text-white font-semibold text-sm mb-4 leading-snug">"{QUIZ_Q.q}"</p>
              <div className="flex flex-col gap-2">
                {QUIZ_Q.options.map((o, i) => (
                  <Link key={i} to="/quiz"
                    className="text-xs text-white/70 px-3 py-2 rounded-xl transition-all hover:bg-white/10 hover:text-white"
                    style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)' }}>
                    {String.fromCharCode(65+i)}) {o}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
