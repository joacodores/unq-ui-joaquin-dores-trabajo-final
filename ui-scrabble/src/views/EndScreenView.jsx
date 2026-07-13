import { useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { MainButton, WordChain, ScoreDisplay, StatRow, Leaderboard } from '../components'
import { saveScore } from '../services/leaderboard'
import './EndScreenView.css'

function EndScreenView() {
  const navigate = useNavigate()
  const { state } = useLocation()

  const words = state?.words ?? []
  const score = state?.score ?? 0
  const savedRef = useRef(false)

  useEffect(() => {
    if (score > 0 && !savedRef.current) {
      savedRef.current = true
      saveScore(score, words)
    }
  }, [])

  return (
    <div className="end-screen">
      <div className="end-screen__layout">
        <div className="end-screen__card">
          <h2 className="end-screen__title">¡Tiempo!</h2>

          <ScoreDisplay score={score} label="Puntaje final" />

          <div className="end-screen__stats">
            <StatRow label="Palabras encadenadas" value={words.length} />
            <StatRow label="Letras totales" value={score} />
          </div>

          <div>
            <p className="end-screen__section-label">Tu cadena</p>
            <WordChain words={words} />
          </div>

          <div className="end-screen__button-container">
            <MainButton label="Jugar de nuevo" onClick={() => navigate('/startScreen')} />
          </div>
        </div>

        <Leaderboard highlightScore={score} />
      </div>
    </div>
  )
}

export default EndScreenView
