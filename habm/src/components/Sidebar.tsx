import type { Person } from '../types'
import { classNames } from '../utils/classNames'

interface SidebarProps {
  persons: Person[]
  selectedPersonId: string
  onSelectPerson: (personId: string) => void
  onSelectPackliste: () => void
  currentView: 'persons' | 'packliste'
  sidebarOpen: boolean
}

export const Sidebar = ({
  persons,
  selectedPersonId,
  onSelectPerson,
  onSelectPackliste,
  currentView,
  sidebarOpen,
}: SidebarProps) => {
  return (
    <nav id="sidebar" className={classNames('sidebar', sidebarOpen && 'open')} aria-label="Navigation">
      <div className="nav-header">
        <h2>Personen</h2>
      </div>
      <ul id="personList" className="person-list">
        {persons.map((person) => (
          <li key={person.id}>
            <button
              type="button"
              className={classNames('person-item', selectedPersonId === person.id && currentView === 'persons' && 'active')}
              onClick={() => onSelectPerson(person.id)}
            >
              {person.name}
            </button>
          </li>
        ))}
      </ul>

      <div className="extras-section">
        <div className="section-header">
          <h2>Extras</h2>
        </div>
        <ul className="extras-list">
          <li>
            <button
              type="button"
              className={classNames('extras-item', currentView === 'packliste' && 'active')}
              onClick={onSelectPackliste}
            >
              Packliste
            </button>
          </li>
        </ul>
      </div>

      <div className="sidebar-footer">
        <p className="soviet-tag">De Maschienenbau Klassn brauch ma ned Hazn, de san söba woam</p>
      </div>
    </nav>
  )
}
