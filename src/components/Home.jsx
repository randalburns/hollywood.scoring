import { useState } from 'react'

const ICON = `${import.meta.env.BASE_URL}icon-512.png`

export default function Home({ sessions, onNew, onResume, onDelete }) {
  return (
    <div className="home-screen">
      <div className="home-hero">
        <img className="home-icon" src={ICON} alt="" width="132" height="132" />
        <h1 className="home-title">Hollywood <span>Gin</span></h1>
        <div className="deco-rule home-rule"><span>◆</span></div>
      </div>

      <div className="home-body">
        <button className="btn-primary btn-lg" onClick={onNew}>+ New Game</button>

        {sessions.length > 0 && (
          <div className="session-list">
            <div className="deco-rule"><span>Saved Games</span></div>
            {sessions.map(s => (
              <SessionCard
                key={s.id}
                session={s}
                onResume={() => onResume(s)}
                onDelete={() => onDelete(s.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function SessionCard({ session, onResume, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  const { name, players, handLog, completed, updatedAt } = session
  const date = new Date(updatedAt).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
  })

  return (
    <div className="session-card">
      <button className="session-info" onClick={onResume}>
        <span className="session-name">{name}</span>
        <span className="session-players">{players[0]} vs {players[1]}</span>
        <span className="session-meta">
          {handLog.length} {handLog.length === 1 ? 'hand' : 'hands'} · {date}
        </span>
      </button>
      <div className="session-right">
        {confirming ? (
          <>
            <button className="session-confirm" onClick={onDelete}>Delete</button>
            <button className="session-keep" onClick={() => setConfirming(false)}>Keep</button>
          </>
        ) : (
          <>
            <span className={`session-badge ${completed ? 'badge-done' : 'badge-active'}`}>
              {completed ? 'Done' : 'Active'}
            </span>
            <button
              className="session-delete"
              onClick={() => setConfirming(true)}
              aria-label={`Delete ${name}`}
            >
              ×
            </button>
          </>
        )}
      </div>
    </div>
  )
}
