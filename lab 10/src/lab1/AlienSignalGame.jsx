import { useState, useEffect, useCallback } from 'react'
import Card from './Card.jsx'
import './lab1.css'

const SIGNAL_POOL = ['⌬', '⍟', '⎔', '◈', '⬡', '⎊', '◉', '⬢']

function shuffle(items) {
  const arr = items.map((item, index) => ({ ...item, sort: Math.random(), _i: index }))
  arr.sort((a, b) => a.sort - b.sort)
  return arr.map(({ sort: _s, _i, ...rest }) => rest)
}

function buildDeck() {
  const paired = SIGNAL_POOL.flatMap((signal, pairId) => [
    { id: `c-${pairId}-a`, pairId, signal },
    { id: `c-${pairId}-b`, pairId, signal },
  ])
  return shuffle(paired)
}

function AlienSignalGame() {
  const [cards, setCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedCards, setMatchedCards] = useState([])
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(0)
  const [timerRunning, setTimerRunning] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [timeBonus, setTimeBonus] = useState(0)

  useEffect(() => {
    setCards(buildDeck())
  }, [])

  useEffect(() => {
    if (!timerRunning || gameComplete) return undefined
    const id = window.setInterval(() => {
      setTime((t) => t + 1)
    }, 1000)
    return () => window.clearInterval(id)
  }, [timerRunning, gameComplete])

  useEffect(() => {
    if (flippedCards.length !== 2) return undefined
    const [id1, id2] = flippedCards
    const c1 = cards.find((c) => c.id === id1)
    const c2 = cards.find((c) => c.id === id2)
    if (!c1 || !c2 || c1.pairId === c2.pairId) return undefined

    const timeoutId = window.setTimeout(() => {
      setFlippedCards([])
    }, 1000)

    return () => window.clearTimeout(timeoutId)
  }, [flippedCards, cards])

  useEffect(() => {
    if (matchedCards.length !== 8 || gameComplete) return
    setTimerRunning(false)
    setGameComplete(true)
    const bonus = Math.max(0, 400 - time * 8)
    setTimeBonus(bonus)
  }, [matchedCards.length, gameComplete, time])

  const handleCardClick = useCallback(
    (cardId) => {
      if (gameComplete) return
      const card = cards.find((c) => c.id === cardId)
      if (!card) return
      if (matchedCards.includes(card.pairId)) return
      if (flippedCards.includes(cardId)) return
      if (flippedCards.length >= 2) return

      if (flippedCards.length === 0) {
        if (!timerRunning) setTimerRunning(true)
        setFlippedCards([cardId])
        return
      }

      const firstId = flippedCards[0]
      const first = cards.find((c) => c.id === firstId)
      if (!first) return

      setFlippedCards([firstId, cardId])

      if (first.pairId === card.pairId) {
        setMatchedCards((prev) => [...prev, card.pairId])
        setFlippedCards([])
        setScore((s) => s + 100)
      } else {
        setScore((s) => s - 10)
      }
    },
    [cards, flippedCards, matchedCards, gameComplete, timerRunning],
  )

  const finalTotal = gameComplete ? score + timeBonus : null

  return (
    <div className="lab1">
      <header className="lab1-header">
        <h1>Alien Signal Decryption</h1>
        <p className="lab1-sub">Match all 8 pairs on the 4×4 grid. Timer starts on your first flip.</p>
        <div className="lab1-stats">
          <div className="lab1-stat">
            <span className="lab1-stat__label">Score</span>
            <span className="lab1-stat__value">{score}</span>
          </div>
          <div className="lab1-stat">
            <span className="lab1-stat__label">Time</span>
            <span className="lab1-stat__value">{time}s</span>
          </div>
        </div>
      </header>

      <div className="lab1-grid" role="grid" aria-label="Signal cards">
        {cards.map((card) => {
          const isMatched = matchedCards.includes(card.pairId)
          const isFlipped = flippedCards.includes(card.id)
          const isRevealed = isFlipped || isMatched
          const disableClick =
            gameComplete || isMatched || (flippedCards.length === 2 && !isFlipped)

          return (
            <Card
              key={card.id}
              signal={card.signal}
              isRevealed={isRevealed}
              isMatched={isMatched}
              disabled={disableClick}
              onClick={() => handleCardClick(card.id)}
            />
          )
        })}
      </div>

      {gameComplete && (
        <section className="lab1-result" aria-live="polite">
          <h2>Decryption complete</h2>
          <p>
            Base score: <strong>{score}</strong>
          </p>
          <p>
            Time bonus: <strong>+{timeBonus}</strong> (faster completion earns more)
          </p>
          <p className="lab1-result__total">
            Final score: <strong>{finalTotal}</strong>
          </p>
          <button
            type="button"
            className="lab1-btn"
            onClick={() => {
              setCards(buildDeck())
              setFlippedCards([])
              setMatchedCards([])
              setScore(0)
              setTime(0)
              setTimerRunning(false)
              setGameComplete(false)
              setTimeBonus(0)
            }}
          >
            New game
          </button>
        </section>
      )}
    </div>
  )
}

export default AlienSignalGame
