function Card({ signal, onClick, isRevealed, isMatched, disabled }) {
  return (
    <button
      type="button"
      className={`lab1-card ${isRevealed ? 'lab1-card--revealed' : ''} ${isMatched ? 'lab1-card--matched' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={isRevealed || isMatched ? `Signal ${signal}` : 'Hidden signal'}
    >
      <span className="lab1-card__inner">
        {isRevealed || isMatched ? (
          <span className="lab1-card__signal">{signal}</span>
        ) : (
          <span className="lab1-card__blank">?</span>
        )}
      </span>
    </button>
  )
}

export default Card
