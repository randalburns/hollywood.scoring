import { useState } from 'react'

export default function Setup({ onStart, onBack }) {
  const [name, setName] = useState('')
  const [p1, setP1]     = useState('')
  const [p2, setP2]     = useState('')

  function handleStart(e) {
    e.preventDefault()
    const gameName = name.trim() || `Game ${new Date().toLocaleDateString()}`
    onStart(gameName, p1.trim() || 'Player 1', p2.trim() || 'Player 2')
  }

  return (
    <div className="setup-screen">
      <header className="top-bar">
        <div className="bar-row">
          <button type="button" className="btn-ghost btn-exit" onClick={onBack}>← Back</button>
          <h1 className="board-title">New Game</h1>
          <span />
        </div>
      </header>
      <form onSubmit={handleStart} className="setup-form">
          <div className="field-group">
            <label className="field-label" htmlFor="game-name">Game Name</label>
            <input
              id="game-name"
              maxLength={40}
              className="field-input"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Pants versus Jakers"
              autoCapitalize="words"
              autoComplete="off"
            />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="player-1">Player 1</label>
            <input
              id="player-1"
              maxLength={40}
              className="field-input"
              type="text"
              value={p1}
              onChange={e => setP1(e.target.value)}
              placeholder="Enter name"
              autoCapitalize="words"
              autoComplete="off"
            />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="player-2">Player 2</label>
            <input
              id="player-2"
              maxLength={40}
              className="field-input"
              type="text"
              value={p2}
              onChange={e => setP2(e.target.value)}
              placeholder="Enter name"
              autoCapitalize="words"
              autoComplete="off"
            />
          </div>
          <button type="submit" className="btn-primary btn-lg">Start Game</button>
      </form>
    </div>
  )
}
