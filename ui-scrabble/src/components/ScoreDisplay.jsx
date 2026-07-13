import './ScoreDisplay.css'

function ScoreDisplay({ score, label = 'Puntaje' }) {
  return (
    <div className="score-display">
      <span className="score-display__label">{label}</span>
      <span className="score-display__value">{score}</span>
    </div>
  )
}

export default ScoreDisplay
