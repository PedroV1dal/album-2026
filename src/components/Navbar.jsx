import { useState } from 'react'

export default function Navbar({ stats, exportDuplicates, onReset }) {
  const [copied, setCopied] = useState(false)
  const [showReset, setShowReset] = useState(false)

  const handleExport = () => {
    const text = exportDuplicates()
    if (!text) return alert('Nenhuma figurinha repetida registrada.')
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleReset = () => {
    if (showReset) {
      onReset()
      setShowReset(false)
    } else {
      setShowReset(true)
      setTimeout(() => setShowReset(false), 3000)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">⚽</span>
        <span className="navbar-title">Álbum Copa 2026</span>
      </div>

      <div className="navbar-stats">
        <div className="stat-chip total">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-chip owned">
          <span className="stat-value">{stats.owned}</span>
          <span className="stat-label">Coladas</span>
        </div>
        <div className="stat-chip duplicate">
          <span className="stat-value">{stats.duplicate}</span>
          <span className="stat-label">Repetidas</span>
        </div>
        <div className="stat-chip missing">
          <span className="stat-value">{stats.missing}</span>
          <span className="stat-label">Faltam</span>
        </div>

        <div className="navbar-progress-wrap">
          <div className="navbar-progress">
            <div className="navbar-progress-fill" style={{ width: `${stats.percent}%` }} />
          </div>
          <span className="navbar-percent">{stats.percent}%</span>
        </div>
      </div>

      <div className="navbar-actions">
        <button className="btn-export" onClick={handleExport}>
          {copied ? '✅ Copiado!' : '📋 Exportar repetidas'}
        </button>
        <button
          className={`btn-reset ${showReset ? 'confirm' : ''}`}
          onClick={handleReset}
          title="Reiniciar álbum"
        >
          {showReset ? '⚠️ Confirmar?' : '🔄'}
        </button>
      </div>
    </nav>
  )
}
