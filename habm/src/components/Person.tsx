import { useEffect, useState } from 'react'
import type { Person } from '../types'
import { getPersonImages } from '../data/persons'

interface PersonComponentProps {
  person: Person
}

const IMAGE_EXTENSIONS = ['.avif', '.png', '.jpg', '.jpeg', '.gif']

function isImagePath(entry: string): boolean {
  const lower = entry.toLowerCase()
  return IMAGE_EXTENSIONS.some((ext) => lower.endsWith(ext))
}

function RedactedBar({ chars }: { chars: number }) {
  return (
    <span className="redacted" style={{ width: `${chars}ch` }} aria-label="geschwärzt">
      {' '}
    </span>
  )
}

function renderEducation(person: Person) {
  return person.education
    .filter((edu) => edu.title || edu.institution || edu.year || edu.details)
    .map((edu) => (
      <li key={`${person.id}-${edu.title}`}>
        <strong>{edu.title}</strong> — {edu.institution} <span className="highlight">({edu.year})</span>
        <br />
        <small>{edu.details}</small>
      </li>
    ))
}

function renderList(items: string[]) {
  return items.map((item) => <li key={item}>{item}</li>)
}

function renderCitations(person: Person) {
  return person.citations.map(([text, attribution], index) => (
    <li className="citation" key={`${person.id}-citation-${index}`}>
      <blockquote className="citation-text">„{text}“</blockquote>
      <cite className="citation-attribution">{attribution}</cite>
    </li>
  ))
}

function renderPlaceholder(entry: string) {
  if (isImagePath(entry)) {
    return (
      <div className="placeholder-image" key={entry}>
        <img src={entry} alt={entry} />
      </div>
    )
  }
  return (
    <div className="placeholder-image" key={entry}>
      {entry}
      <br />
      <span className="badge">Bild hier</span>
    </div>
  )
}

export const PersonComponent = ({ person }: PersonComponentProps) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const images = getPersonImages(person)
  const hasEducation = person.education.some((edu) => edu.title || edu.institution || edu.year || edu.details)

  // Handle ESC key to close fullscreen
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedImage) {
        setSelectedImage(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedImage])

  return (
    <>
      <section className="section">
        <div className="case-file-header">
          <h2>{person.name}</h2>
          {!person.role && <span className="stamp stamp--classified">Geheim</span>}
        </div>
        <p className="highlight">{person.role || <RedactedBar chars={14} />}</p>
        {person.profileImage && (
          <div className={`profile-image ${imageLoaded ? 'loaded' : 'loading'}`}>
            {!imageLoaded && <div className="loading-text">Akte wird geladen …</div>}
            <img
              src={person.profileImage}
              alt={`Profilbild ${person.name}`}
              onLoad={() => setImageLoaded(true)}
              style={{ display: imageLoaded ? 'block' : 'none' }}
            />
          </div>
        )}
        {person.summary ? (
          <p>{person.summary}</p>
        ) : (
          <p className="classified-note">
            <span className="stamp stamp--classified">Akte unvollständig</span> wird nachgereicht, Genosse.
          </p>
        )}
        {person.placeholders.length > 0 && (
          <div className="stat-grid">{person.placeholders.map(renderPlaceholder)}</div>
        )}
      </section>

      <section className="section">
        <h2>Bildung</h2>
        {hasEducation ? <ul className="list">{renderEducation(person)}</ul> : <p>Keine Einträge.</p>}
      </section>

      <section className="section">
        <h2>Kenntnisse</h2>
        {person.skills.length > 0 ? <ul className="list">{renderList(person.skills)}</ul> : <p>Keine Einträge.</p>}
      </section>

      <section className="section">
        <h2>Highlights</h2>
        {person.highlights.length > 0 ? <ul className="list">{renderList(person.highlights)}</ul> : <p>Keine Einträge.</p>}
      </section>

      <section className="section">
        <h2>Zitate</h2>
        {person.citations.length > 0 ? (
          <ul className="list citation-list">{renderCitations(person)}</ul>
        ) : (
          <p className="classified-note">
            <span className="stamp stamp--classified">Akte unvollständig</span> Zitate werden nachgereicht, Genosse.
          </p>
        )}
      </section>

      {images.length > 0 && (
        <section className="section">
          <h2>Bilder Galerie</h2>
          <div className="image-gallery">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
                aria-label={`Galerie Bild ${index + 1} von ${person.name} vergrößern`}
              >
                <img src={image} alt={`Galerie Bild ${index + 1} von ${person.name}`} />
              </button>
            ))}
          </div>
        </section>
      )}

      {selectedImage && (
        <button
          type="button"
          className="image-overlay"
          onClick={() => setSelectedImage(null)}
          aria-label="Vollbildansicht schließen"
        >
          <img src={selectedImage} alt="Vollbild" className="fullscreen-image" />
        </button>
      )}
    </>
  )
}
