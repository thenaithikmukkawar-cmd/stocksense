import type { ReactNode } from 'react'
import Navbar from './Navbar'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: '#0D0D1A' }}>
      <Navbar />
      <main className="pt-[68px]">{children}</main>
    </div>
  )
}
