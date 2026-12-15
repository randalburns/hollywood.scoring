// Hollywood Gin: three games ("streets") scored at once. A player's first
// winning hand counts on 1st Street only, the second on 1st and 2nd, and every
// hand after that on all three. A street closes when either player reaches 100.
// A player whose next street has already closed starts on the next open one.

export const TARGET = 100
export const STREET_NAMES = ['1st Street', '2nd Street', '3rd Street']

const BOX_BONUS = 25
const GAME_BONUS = 100

const freshGame = () => ({ p1: 0, p2: 0, done: false })

// Rebuilds the whole match from the list of hands, so adding, editing and
// deleting a hand all go through the same rules.
export function replayLog(hands) {
  const games = STREET_NAMES.map(freshGame)
  const levels = [0, 0]
  const handLog = []

  for (const { winner, points } of hands) {
    // Each win brings the player onto one more street. If that street has
    // already closed, they move on to the next open one instead, so a win
    // is never wasted on a finished street.
    let level = levels[winner]
    if (level < games.length) {
      level++
      while (level < games.length && games[level - 1].done) level++
    }
    levels[winner] = level
    const activeSlots = []
    games.forEach((g, i) => {
      if (i >= level || g.done) return
      activeSlots.push(i)
      if (winner === 0) g.p1 += points
      else g.p2 += points
      if (g.p1 >= TARGET || g.p2 >= TARGET) g.done = true
    })
    handLog.push({ handNum: handLog.length + 1, winner, points, activeSlots })
  }

  return {
    games,
    handLog,
    p1Level: levels[0],
    p2Level: levels[1],
    completed: games.every(g => g.done),
  }
}

export function settle(games, handLog) {
  const rows = { score: [0, 0], boxes: [0, 0], bonus: [0, 0] }
  const skunked = []

  games.forEach((game, i) => {
    // A skunk (the loser never scored on that street) doubles everything:
    // game score, boxes and the game bonus
    const isSkunk = game.p1 === 0 || game.p2 === 0
    const mult = isSkunk ? 2 : 1
    if (isSkunk) skunked.push(STREET_NAMES[i])

    rows.score[0] += game.p1 * mult
    rows.score[1] += game.p2 * mult
    for (const h of handLog) {
      if (h.activeSlots.includes(i)) rows.boxes[h.winner] += BOX_BONUS * mult
    }
    rows.bonus[game.p1 >= game.p2 ? 0 : 1] += GAME_BONUS * mult
  })

  const totals = [0, 1].map(p => rows.score[p] + rows.boxes[p] + rows.bonus[p])
  const net = totals[0] - totals[1]
  return {
    rows,
    totals,
    skunked,
    winner: net > 0 ? 0 : net < 0 ? 1 : null,
    margin: Math.abs(net),
  }
}

// Whole numbers 1–999 only; returns null for anything else.
export function parsePoints(value) {
  const s = String(value).trim()
  if (!/^\d{1,3}$/.test(s)) return null
  const n = Number(s)
  return n > 0 ? n : null
}
