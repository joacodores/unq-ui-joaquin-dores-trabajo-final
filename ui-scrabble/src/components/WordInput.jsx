import MainButton from './MainButton'
import './WordInput.css'

function WordInput({ value, onChange, onSubmit, disabled, loading, nextLetter }) {
  return (
    <div className="word-input">
      {nextLetter && (
        <p className="word-input__hint">
          Siguiente empieza con: <strong>{nextLetter.toUpperCase()}</strong>
        </p>
      )}
      <div className="word-input__row">
        <input
          className="word-input__field"
          type="text"
          value={value}
          onChange={onChange}
          onKeyDown={e => e.key === 'Enter' && !disabled && onSubmit()}
          placeholder="Escribí una palabra..."
          disabled={disabled}
          autoFocus
        />
        <MainButton label="Enviar" onClick={onSubmit} disabled={disabled} loading={loading} />
      </div>
    </div>
  )
}

export default WordInput
