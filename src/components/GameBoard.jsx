import { useCallback, useState } from 'react'
import HandSheet from './HandSheet'
import Settlement from './Settlement'
import { STREET_NAMES } from '../scoring'

export default function GameBoard({ players, sessionName, games, handLog, p1Level, p2Level, onAddHand, onEditHand, onDeleteHand, onExit }) {
  // null = closed, 'new' = adding a hand, number = editing that hand
  const [sheet, setSheet] = useState(null)
  const closeSheet = useCallback(() => setSheet(null), [])

  const allDone = games.every(g => g.done)
  const editing = typeof sheet === 'number' ? handLog[sheet] : null

  function saveHand(winner, points) {
    if (editing) onEditHand(sheet, winner, points)
    else onAddHand(winner, points)
    closeSheet()
  }

  function deleteHand() {
    onDeleteHand(sheet)
    closeSheet()
  }

  return (
    <div className="board">
      <header className="board-header top-bar">
        <div className="bar-row">
          <button className="btn-ghost btn-exit" onClick={onExit}>← Exit</button>
          <span className="board-title">{sessionName}</span>
          <span className="hand-counter">Hand {handLog.length}</span>
        </div>
      </header>

      <div className="columns-wrap">
        {games.map((game, i) => (
          <ScoreColumn
            key={i}
            gameIdx={i}
            game={game}
            handLog={handLog}
            players={players}
            p1Active={p1Level > i}
            p2Active={p2Level > i}
            onScoreClick={setSheet}
          />
        ))}
      </div>

      {allDone && (
        <Settlement games={games} handLog={handLog} players={players} />
      )}

      <div className="bottom-spacer" />

      <div className="bottom-bar">
        {allDone
          ? <button className="btn-primary btn-add-hand" onClick={onExit}>Done</button>
          : <button className="btn-primary btn-add-hand" onClick={() => setSheet('new')}>+ Add Hand</button>}
      </div>

      {(sheet === 'new' || editing) && (
        <HandSheet
          key={sheet}
          hand={editing}
          players={players}
          onSave={saveHand}
          onDelete={deleteHand}
          onCancel={closeSheet}
        />
      )}
    </div>
  )
}

function ScoreColumn({ gameIdx, game, handLog, players, p1Active, p2Active, onScoreClick }) {
  const colStatus = game.done ? 'done' : (p1Active || p2Active) ? 'active' : 'pending'

  // Each player's column = their own running totals, one entry per box won
  const rows = [[], []]
  const running = [0, 0]
  handLog.forEach((hand, idx) => {
    if (!hand.activeSlots.includes(gameIdx)) return
    running[hand.winner] += hand.points
    rows[hand.winner].push({ val: running[hand.winner], idx })
  })

  const numRows = Math.max(rows[0].length, rows[1].length)
  const leader = game.p1 > game.p2 ? 0 : game.p2 > game.p1 ? 1 : null
  const active = [p1Active, p2Active]

  return (
    <div className={`score-col ${colStatus}`}>
      <div className="score-col-header">
        <span className="score-col-num">{STREET_NAMES[gameIdx]}</span>
        {game.done && <span className="score-col-done-badge">Done</span>}
      </div>

      <div className="score-col-names">
        {players.map((name, p) => (
          <span key={p} className={`score-col-pname p${p + 1}-color ${active[p] ? '' : 'inactive-player'}`}>
            {name.slice(0, 6)}
          </span>
        ))}
      </div>

      <div className="score-col-body">
        {numRows === 0 && (
          <div className="score-col-pending-msg">Not started</div>
        )}
        {Array.from({ length: numRows }, (_, i) => (
          <div key={i} className="score-run-row">
            {[0, 1].map(p => {
              const entry = rows[p][i]
              if (!entry) return <span key={p} />
              const isFinal = i === rows[p].length - 1
              return (
                <button
                  key={p}
                  type="button"
                  className={[
                    `score-run-val p${p + 1}-color`,
                    isFinal ? 'score-run-final' : '',
                    isFinal && leader === p ? 'leading' : '',
                  ].join(' ')}
                  aria-label={`${players[p]} ${entry.val}, edit hand ${entry.idx + 1}`}
                  onClick={() => onScoreClick(entry.idx)}
                >
                  {entry.val}
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
