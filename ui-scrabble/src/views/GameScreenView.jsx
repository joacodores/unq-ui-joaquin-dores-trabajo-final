import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { WordChain, TimerBar, ScoreDisplay, FeedbackMessage, WordInput } from '../components'
import { validateWord } from '../services/wordApi'
import './GameScreenView.css'

function GameScreenView() {
  const navigate = useNavigate()

  const [words, setWords] = useState([])
  const [input, setInput] = useState('')
  const [timeLeft, setTimeLeft] = useState(15)
  const [status, setStatus] = useState('inicio') // 'inicio' | 'jugando' | 'terminado'
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const score = words.reduce((acc, w) => acc + w.length, 0)
  const nextLetter = words.length > 0 ? words[words.length - 1].slice(-1) : null
  const chainRef = useRef(null)

  useEffect(() => {
    if (chainRef.current) {
      chainRef.current.scrollTop = chainRef.current.scrollHeight
    }
  }, [words])

  useEffect(() => {
    if (status !== 'jugando') return

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          setStatus('terminado')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [status])

  useEffect(() => {
    if (status === 'terminado') {
      navigate('/end', { state: { words, score } })
    }
  }, [status, words, score])

  const handleSubmit = async () => {
    const word = input.trim().toLowerCase()
    if (!word) return

    if (words.includes(word)) {
      setError('Esa palabra ya fue utilizada')
      return
    }

    if (nextLetter && word[0] !== nextLetter) {
      setError(`La palabra debe comenzar con "${nextLetter.toUpperCase()}"`)
      return
    }

    setLoading(true)
    try {
      const exists = await validateWord(word)
      if (!exists) {
        setError('Esa palabra no existe en el diccionario')
        return
      }
    } catch {
      setError('Error al conectar con el diccionario, intentá de nuevo')
      return
    } finally {
      setLoading(false)
    }

    if (status === 'inicio') setStatus('jugando')
    setWords(prev => [...prev, word])
    setInput('')
    setError(null)
    setTimeLeft(15)
  }

  return (
    <div className="game-screen">
      <div className="game-screen__card">
        <div className="game-screen__header">
          <ScoreDisplay score={score} />
          <TimerBar timeLeft={timeLeft} maxTime={15} />
        </div>

        <div className="game-screen__section game-screen__section--chain" ref={chainRef}>
          <p className="game-screen__section-label">Cadena</p>
          {words.length === 0
            ? <p className="game-screen__empty">Ingresá tu primera palabra para empezar</p>
            : <WordChain words={words} />
          }
        </div>

        <div className="game-screen__section">
          <WordInput
            value={input}
            onChange={e => { setInput(e.target.value); setError(null) }}
            onSubmit={handleSubmit}
            nextLetter={nextLetter}
            loading={loading}
            disabled={status === 'terminado' || loading}
          />
          <FeedbackMessage type="error" message={error} />
        </div>
      </div>
    </div>
  )
}

export default GameScreenView
