import { useState, useEffect } from 'react'
import Landing from './components/Landing'
import ClaimForm from './components/ClaimForm'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  const [page, setPage] = useState('landing')
  const [claims, setClaims] = useState(() => {
    const saved = localStorage.getItem('fireguard-claims')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('fireguard-claims', JSON.stringify(claims))
  }, [claims])

  const handleSubmitClaim = (claim) => {
    const newClaim = {
      ...claim,
      id: `FG-${Date.now().toString(36).toUpperCase()}`,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      adjusterAssigned: false,
    }
    setClaims(prev => [newClaim, ...prev])
    setPage('dashboard')
  }

  return (
    <div className="app">
      <div className="fire-bg-glow" aria-hidden="true" />
      <Navbar page={page} setPage={setPage} claimCount={claims.length} />
      <main className="main-content">
        {page === 'landing' && <Landing onStart={() => setPage('claim')} />}
        {page === 'claim' && (
          <ClaimForm onSubmit={handleSubmitClaim} onCancel={() => setPage('landing')} />
        )}
        {page === 'dashboard' && (
          <Dashboard claims={claims} onNewClaim={() => setPage('claim')} />
        )}
      </main>
    </div>
  )
}

export default App
