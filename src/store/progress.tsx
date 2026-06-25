import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export const LEVELS = [
  { level: 1,  title: 'Clueless',        xp: 0    },
  { level: 2,  title: 'Curious',         xp: 100  },
  { level: 3,  title: 'Stock Newbie',    xp: 250  },
  { level: 4,  title: 'Stock Rookie',    xp: 500  },
  { level: 5,  title: 'Chart Reader',    xp: 900  },
  { level: 6,  title: 'Ratio Reader',    xp: 1400 },
  { level: 7,  title: 'Market Student',  xp: 2000 },
  { level: 8,  title: 'Junior Analyst',  xp: 3000 },
  { level: 9,  title: 'Stock Nerd',      xp: 4500 },
  { level: 10, title: 'Market Wizard 🧙', xp: 6500 },
]

const STORAGE_KEY = 'stocksense_progress'

function todayStr() { return new Date().toISOString().slice(0, 10) }
function yesterdayStr() { const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10) }

interface ProgressState {
  xp: number
  streak: number
  lastActiveDate: string | null
  termsLearned: number
  chartsExplored: number
  quizzesDone: number
}

const DEFAULT_STATE: ProgressState = {
  xp: 340,
  streak: 5,
  lastActiveDate: yesterdayStr(),
  termsLearned: 7,
  chartsExplored: 3,
  quizzesDone: 4,
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) }
  } catch {}
  return DEFAULT_STATE
}

interface LevelInfo {
  level: number
  title: string
  nextTitle: string
  xpIntoLevel: number
  xpForNext: number
  nextThresholdXp: number
  pct: number
}

interface Ctx extends ProgressState {
  levelInfo: LevelInfo
  addXp: (amount: number) => void
  recordActivity: () => void
  logTermLearned: () => void
  logChartExplored: () => void
  logQuizDone: () => void
}

const ProgressContext = createContext<Ctx | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  function recordActivity() {
    setState(s => {
      const today = todayStr()
      if (s.lastActiveDate === today) return s
      const wasYesterday = s.lastActiveDate === yesterdayStr()
      return { ...s, streak: wasYesterday ? s.streak + 1 : 1, lastActiveDate: today }
    })
  }

  function addXp(amount: number) {
    if (amount > 0) recordActivity()
    setState(s => ({ ...s, xp: Math.max(0, s.xp + amount) }))
  }

  function logTermLearned()   { setState(s => ({ ...s, termsLearned: s.termsLearned + 1 })) }
  function logChartExplored() { setState(s => ({ ...s, chartsExplored: s.chartsExplored + 1 })) }
  function logQuizDone()      { setState(s => ({ ...s, quizzesDone: s.quizzesDone + 1 })) }

  let levelIdx = 0
  for (let i = 0; i < LEVELS.length; i++) {
    if (state.xp >= LEVELS[i].xp) levelIdx = i
  }
  const cur = LEVELS[levelIdx]
  const next = LEVELS[levelIdx + 1]
  const xpIntoLevel = state.xp - cur.xp
  const xpForNext = next ? next.xp - cur.xp : 0
  const pct = next ? Math.min(100, Math.round((xpIntoLevel / xpForNext) * 100)) : 100

  const levelInfo: LevelInfo = {
    level: cur.level,
    title: cur.title,
    nextTitle: next?.title ?? 'Max Level',
    xpIntoLevel,
    xpForNext,
    nextThresholdXp: next?.xp ?? cur.xp,
    pct,
  }

  return (
    <ProgressContext.Provider value={{ ...state, levelInfo, addXp, recordActivity, logTermLearned, logChartExplored, logQuizDone }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider')
  return ctx
}
