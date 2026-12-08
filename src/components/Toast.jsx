import { useEffect } from 'react'

function Toast({ message, type, onClose }) {
  useEffect(() => {
    if (!message) return

    const timer = setTimeout(() => {
      onClose()
    }, 3000)

    return () => clearTimeout(timer)
  }, [message, onClose])

  if (!message) return null

  return (
    <div className={`toast toast-${type}`}>

      <span className="toast-icon">
        {type === 'success' ? '✓' : '⚠'}
      </span>

      <p>{message}</p>

      <button onClick={onClose} type="button">
        ×
      </button>

    </div>
  )
}

export default Toast
