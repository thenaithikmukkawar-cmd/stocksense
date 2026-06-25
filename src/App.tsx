import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ProgressProvider } from './store/progress'
import './index.css'

import HeroSection       from './components/HeroSection'
import OnboardingPage    from './pages/OnboardingPage'
import DashboardPage     from './pages/DashboardPage'
import LearnPage         from './pages/LearnPage'
import FlashcardsPage    from './pages/FlashcardsPage'
import TermDetailPage    from './pages/TermDetailPage'
import ChartsPage        from './pages/ChartsPage'
import ChartViewPage     from './pages/ChartViewPage'
import QuizPage          from './pages/QuizPage'
import QuizActivePage    from './pages/QuizActivePage'
import LeaderboardPage   from './pages/LeaderboardPage'
import ProfilePage       from './pages/ProfilePage'

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"                   element={<HeroSection />} />
          <Route path="/onboarding"         element={<OnboardingPage />} />
          <Route path="/dashboard"          element={<DashboardPage />} />
          <Route path="/learn"              element={<LearnPage />} />
          <Route path="/learn/:deck"        element={<FlashcardsPage />} />
          <Route path="/learn/term/:id"     element={<TermDetailPage />} />
          <Route path="/charts"             element={<ChartsPage />} />
          <Route path="/charts/:ticker"     element={<ChartViewPage />} />
          <Route path="/quiz"               element={<QuizPage />} />
          <Route path="/quiz/:id"           element={<QuizActivePage />} />
          <Route path="/leaderboard"        element={<LeaderboardPage />} />
          <Route path="/profile"            element={<ProfilePage />} />
          <Route path="*"                   element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  )
}
