import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const MODES = [
  { id:'mc',     emoji:'🧠', label:'Multiple Choice', desc:'4 options · 15 sec per question',  color:'#00FF87', questions:5 },
  { id:'tf',     emoji:'⚡', label:'True / False',    desc:'Quick-fire · 10 Qs · 8 sec each',   color:'#FFB800', questions:10 },
  { id:'fill',   emoji:'✏️', label:'Fill the Blank',  desc:'Type the missing term',              color:'#00C2FF', questions:5 },
  { id:'match',  emoji:'🔗', label:'Match the Term',  desc:'Drag term to its definition',        color:'#c084fc', questions:6 },
  { id:'sit',    emoji:'📊', label:'Situation Quiz',  desc:'Real stock scenarios',               color:'#FF4D4D', questions:4 },
]

export default function QuizPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10">
        <div className="mb-10 fade-in">
          <h1 className="text-white font-bold text-3xl mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.04em' }}>
            🎯 Quiz Mode
          </h1>
          <p className="text-white/50 text-sm">Pick a challenge. Earn XP. Beat the board.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 fade-in" style={{ animationDelay:'0.1s' }}>
          {MODES.map(m => (
            <Link key={m.id} to={`/quiz/${m.id}`}
              className="glass-card glass-card-hover p-6 flex flex-col gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-10 pointer-events-none"
                style={{ background:m.color, transform:'translate(30%,-30%)' }}/>
              <span className="text-3xl">{m.emoji}</span>
              <div>
                <p className="text-white font-bold text-lg" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{m.label}</p>
                <p className="text-white/45 text-sm mt-1">{m.desc}</p>
              </div>
              <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/8">
                <span className="text-white/30 text-xs font-mono-data">{m.questions} questions</span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background:`${m.color}15`, color:m.color, fontFamily:"'Space Grotesk',sans-serif" }}>
                  Start →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  )
}
