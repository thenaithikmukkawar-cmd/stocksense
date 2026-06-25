import Layout from '../components/Layout'
import { Flame, Zap, Trophy, BookOpen, BarChart2, Target } from 'lucide-react'

const BADGES = [
  { emoji:'📈', label:'First Chart',     earned:true  },
  { emoji:'🔥', label:'5-Day Streak',    earned:true  },
  { emoji:'🧠', label:'Quiz Perfect',    earned:false },
  { emoji:'📚', label:'Valuation Master',earned:false },
  { emoji:'⚡', label:'Speed Reader',    earned:false },
  { emoji:'🏆', label:'Top 10 Global',   earned:false },
]

const LEVELS = [
  { level:1, title:'Clueless',       xp:0    },
  { level:2, title:'Curious',        xp:100  },
  { level:3, title:'Stock Newbie',   xp:250  },
  { level:4, title:'Chart Looker',   xp:500  },
  { level:5, title:'Term Collector', xp:900  },
  { level:6, title:'Ratio Reader',   xp:1400 },
  { level:7, title:'Market Student', xp:2000 },
  { level:8, title:'Junior Analyst', xp:3000 },
  { level:9, title:'Stock Nerd',     xp:4500 },
  { level:10,title:'Market Wizard 🧙',xp:6500},
]

const ACTIVITY = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const ACTIVITY_DATA = [3,5,2,4,3,1,0]

export default function ProfilePage() {
  const currentXP = 820
  const currentLevel = 4

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-10">

        {/* Profile header */}
        <div className="glass-card p-8 mb-6 flex items-center gap-6 fade-in"
          style={{ border:'1px solid rgba(0,255,135,0.15)' }}>
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center font-bold text-3xl shrink-0"
            style={{ background:'linear-gradient(135deg,#7B2FBE,#00C2FF)', boxShadow:'0 0 32px rgba(123,47,190,0.4)', fontFamily:"'Space Grotesk',sans-serif" }}>
            N
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-white font-bold text-2xl" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>Naithik</h1>
            <p className="text-white/45 text-sm mt-0.5">Stock Rookie · Level 4</p>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1.5">
                <Flame size={14} className="text-[#FFB800]"/>
                <span className="text-[#FFB800] text-sm font-bold">5 day streak</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap size={14} className="text-[#00FF87]"/>
                <span className="text-[#00FF87] text-sm font-bold">820 XP</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Trophy size={14} className="text-[#c084fc]"/>
                <span className="text-[#c084fc] text-sm font-bold">Rank #12</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left: XP + Levels */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* XP Progress */}
            <div className="glass-card p-6 fade-in" style={{ animationDelay:'0.1s' }}>
              <h2 className="text-white font-bold text-base mb-5" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                <Zap size={16} className="inline text-[#00FF87] mr-2 -mt-0.5"/>XP Progress
              </h2>
              <div className="space-y-3">
                {LEVELS.map(l => {
                  const isActive = l.level === currentLevel
                  const isPast = l.level < currentLevel
                  const pct = isActive ? Math.round(((currentXP - LEVELS[l.level-1].xp) / (LEVELS[l.level].xp - LEVELS[l.level-1].xp)) * 100) : isPast ? 100 : 0
                  return (
                    <div key={l.level} className="flex items-center gap-3">
                      <span className="w-5 text-xs font-mono-data shrink-0 text-right"
                        style={{ color: isActive ? '#00FF87' : isPast ? '#39D353' : 'rgba(255,255,255,0.2)' }}>
                        {l.level}
                      </span>
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.07)' }}>
                        <div className="h-full rounded-full transition-all"
                          style={{ width:`${pct}%`, background: isActive ? 'linear-gradient(90deg,#00FF87,#00C2FF)' : isPast ? '#39D35360' : 'transparent' }}/>
                      </div>
                      <span className="text-xs w-28 truncate"
                        style={{ color: isActive ? 'white' : isPast ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.2)', fontFamily:"'Space Grotesk',sans-serif", fontWeight: isActive ? 700 : 400 }}>
                        {l.title}
                      </span>
                      {isActive && <span className="text-[#00FF87] text-[10px] font-bold">← YOU</span>}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Activity */}
            <div className="glass-card p-6 fade-in" style={{ animationDelay:'0.2s' }}>
              <h2 className="text-white font-bold text-base mb-5" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                📅 This Week's Activity
              </h2>
              <div className="flex items-end gap-3">
                {ACTIVITY.map((day, i) => (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full rounded-lg transition-all"
                      style={{ height: `${Math.max(8, ACTIVITY_DATA[i] * 14)}px`, background: ACTIVITY_DATA[i] > 0 ? 'rgba(0,255,135,0.6)' : 'rgba(255,255,255,0.06)' }}/>
                    <span className="text-white/30 text-[10px]">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Stats + Badges */}
          <div className="flex flex-col gap-6">

            {/* Stats */}
            <div className="glass-card p-6 fade-in" style={{ animationDelay:'0.15s' }}>
              <h2 className="text-white font-bold text-base mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Stats</h2>
              <div className="space-y-4">
                {[
                  { icon:<BookOpen size={14}/>, label:'Terms Learned', val:'7', color:'#00FF87' },
                  { icon:<BarChart2 size={14}/>, label:'Charts Explored', val:'3', color:'#00C2FF' },
                  { icon:<Target size={14}/>, label:'Quizzes Done', val:'4', color:'#c084fc' },
                  { icon:<Flame size={14}/>, label:'Best Streak', val:'5 days', color:'#FFB800' },
                ].map(s => (
                  <div key={s.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2" style={{ color: s.color }}>
                      {s.icon}
                      <span className="text-white/60 text-sm">{s.label}</span>
                    </div>
                    <span className="text-white font-bold text-sm font-mono-data">{s.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="glass-card p-6 fade-in" style={{ animationDelay:'0.25s' }}>
              <h2 className="text-white font-bold text-base mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Badges</h2>
              <div className="grid grid-cols-3 gap-3">
                {BADGES.map(b => (
                  <div key={b.label} className="flex flex-col items-center gap-1.5 p-3 rounded-xl"
                    style={{ background: b.earned ? 'rgba(0,255,135,0.08)' : 'rgba(255,255,255,0.03)', border: b.earned ? '1px solid rgba(0,255,135,0.2)' : '1px solid rgba(255,255,255,0.06)', opacity: b.earned ? 1 : 0.4 }}>
                    <span className="text-2xl">{b.emoji}</span>
                    <span className="text-white/50 text-[9px] text-center leading-tight">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
