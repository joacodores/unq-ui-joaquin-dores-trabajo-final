import './MainButton.css'

function MainButton({ label, onClick, disabled, loading = false }) {
  return (
    <button
      className={`main-button ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {loading ? 'Verificando...' : label}
    </button>
  )
}

export default MainButton
