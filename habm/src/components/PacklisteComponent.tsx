import { useState } from 'react'
import type { Animal } from '../types'

interface PacklisteComponentProps {
  animals: Animal[]
}

function WantedPhoto({ animal }: { animal: Animal }) {
  const [broken, setBroken] = useState(false)

  if (broken) {
    return (
      <div className="wanted-photo-missing" role="img" aria-label={`Kein Foto von ${animal.name} vorhanden`}>
        Kein Foto —
        <br />
        Akte unvollständig
      </div>
    )
  }

  return (
    <img
      className="wanted-photo"
      src={animal.picture}
      alt={animal.name}
      onError={() => setBroken(true)}
    />
  )
}

export const PacklisteComponent = ({ animals }: PacklisteComponentProps) => {
  return (
    <>
      <h2 className="view-heading">Packliste - Meist gesuchte Verbrecher</h2>
      <div className="animal-list">
        {animals.map((animal, index) => (
          <div key={animal.id} className="wanted-card">
            <span className="wanted-ribbon">Gesucht</span>
            <WantedPhoto animal={animal} />
            <div className="wanted-info">
              <span className="wanted-filenum">Akte Nr. {String(index + 1).padStart(3, '0')}</span>
              <h3>{animal.name}</h3>
              <p className="animal-reason">{animal.reason}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
