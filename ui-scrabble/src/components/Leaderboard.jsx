import { getLeaderboard } from '../services/leaderboard'
import './Leaderboard.css'

function Leaderboard({ highlightScore }) {
  const entries = getLeaderboard()

  return (
    <div className="leaderboard">
      <h3 className="leaderboard__title">🏆 Top 10</h3>

      {entries.length === 0 ? (
        <p className="leaderboard__empty">Aún no hay puntajes guardados</p>
      ) : (
        <ol className="leaderboard__list">
          {entries.map((entry, i) => (
            <li
              key={i}
              className={`leaderboard__entry ${entry.score === highlightScore ? 'leaderboard__entry--highlight' : ''}`}
            >
              <span className="leaderboard__rank">#{i + 1}</span>
              <span className="leaderboard__score">{entry.score}</span>
              <div className="leaderboard__meta">
                <span className="leaderboard__words">{entry.words} palabras</span>
                <span className="leaderboard__date">{entry.date}</span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default Leaderboard
