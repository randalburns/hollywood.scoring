import { useEffect, useState } from 'react'
import { parsePoints } from '../scoring'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', null, '0', 'back']

// Bottom sheet for recording a new hand, or editing one when `hand` is given.
// Points are entered on the sheet's own keypad rather than the system
// keyboard, so tapping a player can never dismiss it.
export default function HandSheet({ hand, players, onSave, onDelete, onCancel }) {
  const editing = Boolean(hand)
  const [winner, setWinner] = useState(hand ? hand.winner : null)
  const [points, setPoints] = useState(hand ? String(hand.points) : '')

  const value = parsePoints(points)
  const canSubmit = winner !== null && value !== null

  function press(key) {
    setPoints(p => {
      if (key === 'back') return p.slice(0, -1)
      // a hand is never worth 0, so a score can't start with it
      if (p === '' && key === '0') return p
      return p.length < 3 ? p + key : p
    })
  }

  function submit() {
    if (canSubmit) onSave(winner, value)
  }

  // Keyboard users: digits, Backspace, Enter to save, Escape to close
  useEffect(() => {
    function onKey(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Escape') onCancel()
      else if (e.key >= '0' && e.key <= '9' && e.key.length === 1) press(e.key)
      else if (e.key === 'Backspace') press('back')
      else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') submit()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const title = editing ? `Edit Hand ${hand.handNum}` : 'Add Hand'

  return (
    <>
      <div className="sheet-overlay" onClick={onCancel} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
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
          <div className="entry-label">Points</div>
          <div className={`points-display ${points === '' ? 'points-empty' : ''}`} aria-live="polite">
            {points === '' ? '–' : points}
          </div>
          <div className="keypad">
            {KEYS.map((key, i) => key === null ? <span key={i} /> : (
              <button
                key={i}
                type="button"
                className="keypad-btn"
                aria-label={key === 'back' ? 'Delete last digit' : undefined}
                disabled={key === 'back' ? points === '' : key === '0' && points === ''}
                onClick={() => press(key)}
              >
                {key === 'back' ? '⌫' : key}
              </button>
            ))}
          </div>
        </div>

        <div className="sheet-actions">
          {editing
            ? <button type="button" className="btn-danger" onClick={onDelete}>Delete</button>
            : <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>}
          <button type="button" className="btn-primary" disabled={!canSubmit} onClick={submit}>
            {editing ? 'Save' : 'Record Hand'}
          </button>
        </div>

        {editing && (
          <button type="button" className="btn-ghost sheet-cancel" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </>
  )
}
