import './FeedbackMessage.css'

function FeedbackMessage({ type = 'error', message }) {
  if (!message) return null

  return (
    <p className={`feedback-message feedback-message--${type}`}>
      {message}
    </p>
  )
}

export default FeedbackMessage
