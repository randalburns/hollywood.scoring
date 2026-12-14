import { useEffect, useState } from 'react'
import { parsePoints } from '../scoring'

// Bottom sheet for recording a new hand, or editing one when `hand` is given.
export default function HandSheet({ hand, players, onSave, onDelete, onCancel }) {
  const editing = Boolean(hand)
  const [winner, setWinner] = useState(hand ? hand.winner : null)
  const [points, setPoints] = useState(hand ? String(hand.points) : '')

  const value = parsePoints(points)
  const canSubmit = winner !== null && value !== null

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  function handleSubmit(e) {
    e.preventDefault()
    if (canSubmit) onSave(winner, value)
  }

  const title = editing ? `Edit Hand ${hand.handNum}` : 'Add Hand'

  return (
    <>
      <div className="sheet-overlay" onClick={onCancel} />
      <form className="sheet" role="dialog" aria-modal="true" aria-label={title} onSubmit={handleSubmit}>
        <div className="sheet-handle" />
        <h2 className="sheet-title">{title}</h2>

        <div className="entry-section">
          <div className="entry-label">Winner</div>
          <div className="toggle-group">
            {players.map((name, i) => (
              <button
                key={i}
                type="button"
                className={`toggle-btn p${i + 1} ${winner === i ? 'active' : ''}`}
                aria-pressed={winner === i}
                onClick={() => setWinner(i)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="entry-section">
          <label className="entry-label" htmlFor="hand-points">Points</label>
          <input
            id="hand-points"
            className="points-input"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={3}
            value={points}
            onChange={e => setPoints(e.target.value.replace(/\D/g, ''))}
            placeholder="0"
            autoComplete="off"
            autoFocus
          />
        </div>

        <div className="sheet-actions">
          {editing
            ? <button type="button" className="btn-danger" onClick={onDelete}>Delete</button>
            : <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>}
          <button type="submit" className="btn-primary" disabled={!canSubmit}>
            {editing ? 'Save' : 'Record Hand'}
          </button>
        </div>

        {editing && (
          <button type="button" className="btn-ghost sheet-cancel" onClick={onCancel}>Cancel</button>
        )}
      </form>
    </>
  )
}
