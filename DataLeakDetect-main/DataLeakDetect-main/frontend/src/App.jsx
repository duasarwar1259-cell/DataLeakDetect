import { useState } from 'react'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import './index.css'

function App() {
  const [view, setView] = useState('landing')

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      {view === 'landing' ? (
        <LandingPage onEnter={() => setView('dashboard')} />
      ) : (
        <Dashboard onBack={() => setView('landing')} />
      )}
    </div>
  )
}

export default App
