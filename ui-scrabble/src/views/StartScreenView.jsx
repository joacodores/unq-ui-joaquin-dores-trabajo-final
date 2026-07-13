import { useNavigate } from 'react-router-dom'
import { MainButton, Leaderboard } from '../components'
import './StartScreenView.css'

function StartScreenView() {
  const navigate = useNavigate()

  return (
    <div className="start-screen">
      <div className="start-screen__layout">
        <div className="start-screen__card">
          <h1 className="start-screen__title">Palabras Encadenadas</h1>
          <p className="start-screen__description">
            Formá la cadena más larga posible antes de que se agote el tiempo.
          </p>
          <ul className="start-screen__rules">
            <li>15 segundos para encadenar la siguiente palabra</li>
            <li>Cada palabra empieza con la última letra de la anterior</li>
            <li>La palabra debe existir en el diccionario</li>
            <li>No se pueden repetir palabras</li>
            <li>1 punto por cada letra</li>
          </ul>
          <div className="start-screen__button-container">
            <MainButton label="Jugar" onClick={() => navigate('/game')} />
          </div>
        </div>

        <Leaderboard />
      </div>
    </div>
  )
}

export default StartScreenView
