const KEY = 'hollywood_gin_v1'

function isSession(s) {
  return s && typeof s === 'object' && s.id != null &&
    Array.isArray(s.players) && s.players.length === 2 &&
    Array.isArray(s.handLog)
}

export function loadSessions() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(parsed) ? parsed.filter(isSession) : []
  } catch {
    return []
  }
}

// Storage can be full or disabled (private browsing); the in-memory list still
// updates so the current game keeps working.
function save(all) {
  try { localStorage.setItem(KEY, JSON.stringify(all)) }
  catch (err) { console.warn('Could not save games', err) }
  return all
}

export function upsertSession(session) {
  const all = loadSessions()
  const idx = all.findIndex(s => s.id === session.id)
  if (idx >= 0) all[idx] = session
  else all.unshift(session)
  return save(all)
}

export function removeSession(id) {
  return save(loadSessions().filter(s => s.id !== id))
}
