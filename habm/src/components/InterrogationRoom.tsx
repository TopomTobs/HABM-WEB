import { useMemo, useState } from 'react'
import type { Person } from '../types'
import { classNames } from '../utils/classNames'

interface InterrogationRoomProps {
  persons: Person[]
}

type Fact = { personId: string; text: string; kind: 'highlight' | 'citation' }
type Round = { fact: Fact; options: Person[] }

const OPTION_COUNT = 4
const BEST_STREAK_KEY = 'verhoer-best-streak'

function buildFactPool(persons: Person[]): Fact[] {
  return persons.flatMap((person) => [
    ...person.highlights.map((text): Fact => ({ personId: person.id, text, kind: 'highlight' })),
    ...person.citations.map(([text]): Fact => ({ personId: person.id, text, kind: 'citation' })),
  ])
}

function pickQuestion(pool: Fact[], persons: Person[], avoidText?: string): Round {
  let fact = pool[Math.floor(Math.random() * pool.length)]
  for (let attempts = 0; fact.text === avoidText && attempts < 5 && pool.length > 1; attempts++) {
    fact = pool[Math.floor(Math.random() * pool.length)]
  }

  const correctPerson = persons.find((person) => person.id === fact.personId)!
  const distractors = persons
    .filter((person) => person.id !== fact.personId)
    .sort(() => Math.random() - 0.5)
    .slice(0, OPTION_COUNT - 1)
  const options = [correctPerson, ...distractors].sort(() => Math.random() - 0.5)

  return { fact, options }
}

function readBestStreak(): number {
  const raw = window.localStorage.getItem(BEST_STREAK_KEY)
  const value = raw ? Number(raw) : 0
  return Number.isFinite(value) ? value : 0
}

export function InterrogationRoom({ persons }: InterrogationRoomProps) {
  const pool = useMemo(() => buildFactPool(persons), [persons])
  const [round, setRound] = useState<Round | null>(() => (pool.length > 0 ? pickQuestion(pool, persons) : null))
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [askedCount, setAskedCount] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(() => readBestStreak())

  if (!round) {
    return (
      <>
        <h2 className="view-heading">Verhörzimmer</h2>
        <p className="classified-note">Keine Aussagen in den Akten — kein Verhör möglich, Genosse.</p>
      </>
    )
  }

  const answer = (personId: string) => {
    if (selectedId) return
    setSelectedId(personId)
    setAskedCount(askedCount + 1)

    if (personId === round.fact.personId) {
      setCorrectCount(correctCount + 1)
      const nextStreak = streak + 1
      setStreak(nextStreak)
      if (nextStreak > bestStreak) {
        setBestStreak(nextStreak)
        window.localStorage.setItem(BEST_STREAK_KEY, String(nextStreak))
      }
    } else {
      setStreak(0)
    }
  }

  const next = () => {
    setRound(pickQuestion(pool, persons, round.fact.text))
    setSelectedId(null)
  }

  const isAnswered = selectedId !== null
  const wasCorrect = selectedId === round.fact.personId

  return (
    <div className="interrogation">
      <h2 className="view-heading">Verhörzimmer</h2>
      <div className="interrogation-score">
        <span>
          Richtig: <strong>{correctCount}</strong> / {askedCount}
        </span>
        <span>
          Serie: <strong>{streak}</strong>
        </span>
        <span>
          Bestwert: <strong>{bestStreak}</strong>
        </span>
      </div>

      <p className="interrogation-prompt">
        „{round.fact.text}“ — {round.fact.kind === 'citation' ? 'wer hat das gesagt, Genosse?' : 'wessen Akte ist das, Genosse?'}
      </p>

      <div className="interrogation-options">
        {round.options.map((person) => {
          const isSelected = selectedId === person.id
          const isCorrectAnswer = person.id === round.fact.personId
          return (
            <button
              key={person.id}
              type="button"
              className={classNames(
                'interrogation-option',
                isAnswered && isCorrectAnswer && 'is-correct',
                isAnswered && isSelected && !isCorrectAnswer && 'is-wrong'
              )}
              onClick={() => answer(person.id)}
              disabled={isAnswered}
            >
              {person.profileImage && <img src={person.profileImage} alt="" />}
              {person.name}
            </button>
          )
        })}
      </div>

      {isAnswered && (
        <div className="interrogation-verdict">
          <span className={`stamp ${wasCorrect ? 'stamp--approved' : 'stamp--denied'}`}>
            {wasCorrect ? 'Bestätigt' : 'Falsch, Genosse'}
          </span>
          <button type="button" className="interrogation-next" onClick={next}>
            Nächste Akte
          </button>
        </div>
      )}
    </div>
  )
}
