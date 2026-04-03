import { useState, useEffect, useCallback } from 'react'
import AlienSignalGame from './lab1/AlienSignalGame.jsx'
import TravelerOnboarding from './lab2/TravelerOnboarding.jsx'
import TaskManagerApp from './task3/App.jsx'
import './App.css'

const TABS = [
  { id: 'lab1', label: 'Lab 1 · Alien Signals' },
  { id: 'lab2', label: 'Lab 2 · Traveler Onboarding' },
  { id: 'lab3', label: 'Lab 3 · Task Manager' },
]

function App() {
  const [tab, setTab] = useState('lab1')
  const [travelerDirty, setTravelerDirty] = useState(false)

  useEffect(() => {
    document.title = 'Lab 10 — React'
  }, [])

  const onTravelerDirty = useCallback((d) => setTravelerDirty(d), [])

  const goTab = (id) => {
    if (tab === 'lab2' && travelerDirty && id !== 'lab2') {
      const ok = window.confirm('You have unsaved changes. Leave this section?')
      if (!ok) return
    }
    setTab(id)
  }

  return (
    <div className="lab-shell">
      <nav className="lab-nav" aria-label="Lab tasks">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={tab === t.id ? 'lab-nav__btn lab-nav__btn--active' : 'lab-nav__btn'}
            onClick={() => goTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="lab-main">
        {tab === 'lab1' && <AlienSignalGame />}
        {tab === 'lab2' && <TravelerOnboarding onDirtyChange={onTravelerDirty} />}
        {tab === 'lab3' && <TaskManagerApp />}
      </main>
    </div>
  )
}

export default App
