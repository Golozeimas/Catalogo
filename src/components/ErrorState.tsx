import "./ErrorState.css"

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="error-container" role="alert">
      <div className="error-card">
        <h2 className="error-title">Ops! Algo deu errado</h2>
        <p className="error-message">{message}</p>
        <button className="error-button" type="button" onClick={onRetry}>
          Tentar novamente
        </button>
      </div>
    </div>
  )
}

export default ErrorState
