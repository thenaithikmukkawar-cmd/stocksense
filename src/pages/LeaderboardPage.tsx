import { useState } from 'react'
import Layout from '../components/Layout'
import { useProgress } from '../store/progress'

export const GLOBAL_OTHERS = [
  { name:'Arjun M.',  xp:2450, streak:12, level:'Market Student' },
  { name:'Priya K.',  xp:2100, streak:8,  level:'Market Student' },
  { name:'Rahul S.',  xp:1890, streak:15, level:'Junior Analyst' },
  { name:'Sneha T.',  xp:1650, streak:5,  level:'Ratio Reader' },
  { name:'Dev R.',    xp:1200, streak:3,  level:'Term Collector' },
  { name:'Meera P.',  xp:1100, streak:7,  level:'Term Collector' },
  { name:'Karan S.',  xp:980,  streak:2,  level:'Chart Looker' },
  { name:'Aisha M.',  xp:870,  streak:9,  level:'Chart Looker' },
]

const FRIENDS_OTHERS = [
  { name:'Priya K.',  xp:2100, streak:8, level:'Market Student' },
  { name:'Rohit D.',  xp:540,  streak:1, level:'Stock Newbie' },
]

export function withRanks(others: { name: string; xp: number; streak: number; level: string }[], you: { name: string; xp: number; streak: number; level: string }) {
  const merged = [...others, you].sort((a, b) => b.xp - a.xp)
  return merged.map((u, i) => ({
    ...u,
    rank: i + 1,
    isYou: u.name === 'You',
    icon: i === 0 ? '👑' : i === 1 ? '🥈' : i === 2 ? '🥉' : u.name === 'You' ? '→' : String(i + 1),
  }))
}

export default function LeaderboardPage() {
  const [tab, setTab] = useState<'global'|'friends'>('global')
  const { xp, streak, levelInfo } = useProgress()
  const you = { name: 'You', xp, streak, level: levelInfo.title }
  const data = tab === 'global' ? withRanks(GLOBAL_OTHERS, you) : withRanks(FRIENDS_OTHERS, you)

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-6 lg:px-10 py-10">
        <div className="mb-8 fade-in">
          <h1 className="text-white font-bold text-3xl mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>
            🏆 Leaderboard
          </h1>
          <p className="text-white/50 text-sm">This week · Resets Sunday</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 fade-in" style={{ animationDelay:'0.1s' }}>
          {(['global','friends'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="px-6 py-2.5 rounded-full font-bold text-sm capitalize transition-all"
              style={{ fontFamily:"'Space Grotesk',sans-serif", background: tab===t ? '#00FF87' : 'rgba(255,255,255,0.07)', color: tab===t ? '#0D0D1A' : 'rgba(255,255,255,0.6)' }}>
              {t}
            </button>
          ))}
        </div>

        {/* Top 3 podium */}
        {data.length >= 3 && (
          <div className="flex items-end justify-center gap-4 mb-8 fade-in" style={{ animationDelay:'0.15s' }}>
            {/* 2nd */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl"
                style={{ background:'linear-gradient(135deg,#8892A4,#5a6272)' }}>
                {data[1].name.charAt(0)}
              </div>
              <span className="text-white/70 text-sm font-medium">{data[1].name}</span>
              <span className="text-white/40 text-xs font-mono-data">{data[1].xp.toLocaleString()} XP</span>
              <div className="w-20 h-16 rounded-t-xl flex items-center justify-center text-2xl"
                style={{ background:'rgba(136,146,164,0.15)', border:'1px solid rgba(136,146,164,0.2)' }}>🥈</div>
            </div>
            {/* 1st */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl"
                style={{ background:'linear-gradient(135deg,#FFB800,#FF8C00)', boxShadow:'0 0 24px rgba(255,184,0,0.4)' }}>
                {data[0].name.charAt(0)}
              </div>
              <span className="text-white font-semibold text-sm">{data[0].name}</span>
              <span className="text-[#FFB800] text-xs font-bold font-mono-data">{data[0].xp.toLocaleString()} XP</span>
              <div className="w-20 h-24 rounded-t-xl flex items-center justify-center text-2xl"
                style={{ background:'rgba(255,184,0,0.1)', border:'1px solid rgba(255,184,0,0.25)' }}>👑</div>
            </div>
            {/* 3rd */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl"
                style={{ background:'linear-gradient(135deg,#CD7F32,#a0642a)' }}>
                {data[2].name.charAt(0)}
              </div>
              <span className="text-white/70 text-sm font-medium">{data[2].name}</span>
              <span className="text-white/40 text-xs font-mono-data">{data[2].xp.toLocaleString()} XP</span>
              <div className="w-20 h-12 rounded-t-xl flex items-center justify-center text-2xl"
                style={{ background:'rgba(205,127,50,0.15)', border:'1px solid rgba(205,127,50,0.2)' }}>🥉</div>
            </div>
          </div>
        )}

        {/* Full list */}
        <div className="flex flex-col gap-2 fade-in" style={{ animationDelay:'0.2s' }}>
          {data.map((u, i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all"
              style={{
                background: u.isYou ? 'rgba(0,255,135,0.08)' : 'rgba(255,255,255,0.03)',
                border: u.isYou ? '1px solid rgba(0,255,135,0.2)' : '1px solid rgba(255,255,255,0.06)',
              }}>
              <span className="text-base w-6 text-center shrink-0"
                style={{ color: u.rank<=3 ? '#FFB800' : 'rgba(255,255,255,0.3)' }}>
                {u.rank <= 3 ? u.icon : `#${u.rank}`}
              </span>
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                style={{ background: u.isYou ? 'rgba(0,255,135,0.2)' : 'rgba(255,255,255,0.1)', color: u.isYou ? '#00FF87' : 'white', fontFamily:"'Space Grotesk',sans-serif" }}>
                {u.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: u.isYou ? '#00FF87' : 'rgba(255,255,255,0.9)', fontFamily:"'Space Grotesk',sans-serif" }}>{u.name}</p>
                <p className="text-white/30 text-xs mt-0.5">{u.level} · 🔥{u.streak}</p>
              </div>
              <span className="text-sm font-bold font-mono-data shrink-0" style={{ color: u.isYou ? '#00FF87' : 'rgba(255,255,255,0.5)' }}>
                {u.xp.toLocaleString()} XP
              </span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  )
}
