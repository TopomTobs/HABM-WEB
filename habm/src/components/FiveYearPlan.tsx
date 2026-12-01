import { useEffect, useState } from 'react'

const PRODUCED_KEY = 'fyp-produced'
const PLANS_KEY = 'fyp-plans-completed'
const TARGET = 150

const MESSAGES = [
  'Die Traktorenproduktion steigt.',
  'Stachanow wäre stolz auf dich.',
  'Noch mehr Stahl für die Partei!',
  'Der Plan ist in Arbeit, Genosse.',
  'Übererfüllung des Plans entdeckt!',
  'Die Fabrik läuft heiß.',
]

function readStored(key: string): number {
  const raw = window.localStorage.getItem(key)
  const value = raw ? Number(raw) : 0
  return Number.isFinite(value) ? value : 0
}

export function FiveYearPlan() {
  const [produced, setProduced] = useState(() => readStored(PRODUCED_KEY))
  const [plansCompleted, setPlansCompleted] = useState(() => readStored(PLANS_KEY))
  const [message, setMessage] = useState('Jeder Klick ein Beitrag zum Plan.')

  useEffect(() => {
    window.localStorage.setItem(PRODUCED_KEY, String(produced))
  }, [produced])

  useEffect(() => {
    window.localStorage.setItem(PLANS_KEY, String(plansCompleted))
  }, [plansCompleted])

  const produce = () => {
    const gain = 1 + Math.floor(Math.random() * 4)
    const total = produced + gain

    if (total >= TARGET) {
      const completed = plansCompleted + 1
      setProduced(total - TARGET)
      setPlansCompleted(completed)
      setMessage(`Fünfjahresplan Nr. ${completed} erfüllt! Ein neuer beginnt.`)
    } else {
      setProduced(total)
      setMessage(MESSAGES[Math.floor(Math.random() * MESSAGES.length)])
    }
  }

  const percent = Math.min(100, Math.round((produced / TARGET) * 100))

  return (
    <div className="fyp-widget" role="group" aria-label="Fünfjahresplan Produktionszähler">
      <span className="fyp-title">Fünfjahresplan</span>
      <div className="fyp-bar">
        <div className="fyp-bar-fill" style={{ width: `${percent}%` }} />
      </div>
      <div className="fyp-row">
        <span className="fyp-count">
          {produced} / {TARGET} t Stahl{plansCompleted > 0 ? ` · Pläne: ${plansCompleted}` : ''}
        </span>
        <button type="button" className="fyp-button" onClick={produce} aria-label="Produktion steigern">
          ☭
        </button>
      </div>
      <p className="fyp-message">{message}</p>
    </div>
  )
}
