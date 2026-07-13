import './TimerBar.css'

function TimerBar({ timeLeft, maxTime = 15 }) {
  const pct = (timeLeft / maxTime) * 100
  const isLow = timeLeft <= 5

  return (
    <div className="timer-bar">
      <span className={`timer-bar__label ${isLow ? 'timer-bar__label--low' : ''}`}>
        {timeLeft}s
      </span>
      <div className="timer-bar__track">
        <div
          className={`timer-bar__fill ${isLow ? 'timer-bar__fill--low' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export default TimerBar
