const Alert = ({ type = 'info', message, onClose }) => {
  const styles = {
    success: 'bg-green-50 border-green-500 text-green-800',
    error: 'bg-red-50 border-red-500 text-red-800',
    warning: 'bg-yellow-50 border-yellow-500 text-yellow-800',
    info: 'bg-blue-50 border-blue-500 text-blue-800',
  }

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  }

  return (
    <div className={`${styles[type]} border-l-4 p-4 rounded-lg flex items-start justify-between mb-4`}>
      <div className="flex items-start">
        <span className="text-xl mr-3">{icons[type]}</span>
        <p>{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="text-xl hover:opacity-70 transition">
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
