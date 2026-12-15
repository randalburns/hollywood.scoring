import { settle } from '../scoring'

export default function Settlement({ games, handLog, players }) {
  const { rows, totals, skunked, winner, margin } = settle(games, handLog)
  const lines = [
    ['Game score', rows.score],
    ['Boxes', rows.boxes],
    ['Game bonuses', rows.bonus],
  ]

  return (
    <div className="settlement">
      <div className="deco-rule"><span>Settlement</span></div>

      <div className="settle-game">
        <div className="settle-grid">
          <div className="settle-col-header" />
          <div className="settle-col-header p1-color">{players[0]}</div>
          <div className="settle-col-header p2-color">{players[1]}</div>

          {lines.map(([label, vals]) => (
            <Row key={label} label={label} vals={vals} />
          ))}
          <Row label="Total" vals={totals} total />
        </div>

        {skunked.length > 0 && (
          <div className="settle-skunk-note">
            {skunked.join(', ')} skunked — game score, boxes and bonus doubled
          </div>
        )}

        <div className="settle-net">
          {winner === null
            ? <span>Tied</span>
            : <><span className="settle-net-winner">{players[winner]}</span>{' wins '}<span className="settle-net-pts">{margin} pts</span></>}
        </div>
      </div>
    </div>
  )
}

function Row({ label, vals, total }) {
  const t = total ? ' settle-total' : ''
  return (
    <>
      <div className={`settle-row-label${t}`}>{label}</div>
      <div className={`settle-val p1-color${t}`}>{vals[0]}</div>
      <div className={`settle-val p2-color${t}`}>{vals[1]}</div>
    </>
  )
}
