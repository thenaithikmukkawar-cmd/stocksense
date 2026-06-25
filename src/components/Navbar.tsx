import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Learn',     path: '/learn' },
  { label: 'Charts',    path: '/charts' },
  { label: 'Quiz',      path: '/quiz' },
  { label: 'Leaderboard', path: '/leaderboard' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] h-[68px] flex items-center px-6 lg:px-12"
        style={{ background: 'rgba(13,13,26,0.85)', borderBottom: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img src="/logo.png" alt="StockSense" width={30} height={30} className="rounded-lg" />
          <span className="text-white font-bold text-lg" style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:'-0.03em' }}>
            StockSense
          </span>
        </Link>

        {/* Center links */}
        <div className="hidden md:flex flex-1 justify-center gap-1">
          {NAV.map(n => {
            const active = pathname === n.path || pathname.startsWith(n.path + '/')
            return (
              <Link key={n.path} to={n.path}
                className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
                style={{
                  fontFamily:"'Space Grotesk',sans-serif",
                  background: active ? '#00FF87' : 'transparent',
                  color: active ? '#0D0D1A' : 'rgba(255,255,255,0.6)',
                }}>
                {n.label}
              </Link>
            )
          })}
        </div>

        {/* Right */}
        <div className="hidden md:flex ml-auto items-center gap-3">
          <Link to="/profile"
            className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
            style={{ background: 'linear-gradient(135deg,#7B2FBE,#00C2FF)', color:'#fff', fontFamily:"'Space Grotesk',sans-serif" }}>
            N
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden ml-auto w-10 h-10 flex items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all"
          onClick={() => setOpen(v => !v)}>
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-3 pt-16"
          style={{ background:'rgba(13,13,26,0.97)', backdropFilter:'blur(20px)' }}>
          {NAV.map(n => (
            <Link key={n.path} to={n.path} onClick={() => setOpen(false)}
              className="text-2xl font-bold py-3 px-8 rounded-2xl w-56 text-center"
              style={{ fontFamily:"'Space Grotesk',sans-serif", color: pathname===n.path ? '#00FF87' : 'rgba(255,255,255,0.8)' }}>
              {n.label}
            </Link>
          ))}
          <Link to="/profile" onClick={() => setOpen(false)}
            className="mt-4 font-bold text-base rounded-full px-10 py-3"
            style={{ background:'#00FF87', color:'#0D0D1A', fontFamily:"'Space Grotesk',sans-serif" }}>
            My Profile
          </Link>
        </div>
      )}
    </>
  )
}
