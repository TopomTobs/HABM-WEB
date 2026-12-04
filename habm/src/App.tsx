import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { persons } from './data/persons'
import { packliste } from './data/packliste'
import { Sidebar } from './components/Sidebar'
import { PersonComponent } from './components/Person'
import { PacklisteComponent } from './components/PacklisteComponent'
import { InterrogationRoom } from './components/InterrogationRoom'
import { CitationsComponent } from './components/CitationsComponent'
import { FiveYearPlan } from './components/FiveYearPlan'
import type { View } from './types'

const ANTHEM_COOKIE = 'play_anthem'
const ANTHEM_SRC = '/soviet-anthem.flac'

function consumeAnthemCookie(): boolean {
  if (!document.cookie.includes(`${ANTHEM_COOKIE}=`)) return false
  document.cookie = `${ANTHEM_COOKIE}=; Path=/; Max-Age=0`
  return true
}

function App() {
  const [selectedPersonId, setSelectedPersonId] = useState(persons[0].id)
  const [currentView, setCurrentView] = useState<View>('persons')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (consumeAnthemCookie()) {
      new Audio(ANTHEM_SRC).play().catch((err) => console.error('Failed to play anthem:', err))
    }
  }, [])

  const selectedPerson = useMemo(
    () => persons.find((p) => p.id === selectedPersonId) ?? persons[0],
    [selectedPersonId]
  )

  const selectPerson = (personId: string) => {
    setSelectedPersonId(personId)
    setCurrentView('persons')
    setSidebarOpen(false)
  }

  const selectPackliste = () => {
    setCurrentView('packliste')
    setSidebarOpen(false)
  }

  const selectInterrogation = () => {
    setCurrentView('verhoer')
    setSidebarOpen(false)
  }

  const selectZitate = () => {
    setCurrentView('zitate')
    setSidebarOpen(false)
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentView, selectedPersonId])

  return (
    <>
      <header className="topbar">
        <button
          id="burger"
          className="burger"
          aria-label="Menü"
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <h1 className="site-title">
          <span className="site-title-star">☭</span>Komitee-Archiv
        </h1>
      </header>

      <Sidebar
        persons={persons}
        selectedPersonId={selectedPersonId}
        onSelectPerson={selectPerson}
        onSelectPackliste={selectPackliste}
        onSelectInterrogation={selectInterrogation}
        onSelectZitate={selectZitate}
        currentView={currentView}
        sidebarOpen={sidebarOpen}
      />

      <div className={`overlay ${sidebarOpen ? 'visible' : ''}`} onClick={() => setSidebarOpen(false)} />

      <main id="content" className="content" role="main">
        {currentView === 'persons' && <PersonComponent key={selectedPerson.id} person={selectedPerson} />}
        {currentView === 'packliste' && <PacklisteComponent animals={packliste} />}
        {currentView === 'verhoer' && <InterrogationRoom persons={persons} />}
        {currentView === 'zitate' && <CitationsComponent />}
      </main>

      <FiveYearPlan />
    </>
  )
}

export default App
