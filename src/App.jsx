import { useMemo, useState } from 'react'
import Home from './components/Home'
import Setup from './components/Setup'
import GameBoard from './components/GameBoard'
import { loadSessions, upsertSession, removeSession } from './storage'
import { replayLog } from './scoring'
import './App.css'

function App() {
  const [screen, setScreen] = useState('home')
  const [sessions, setSessions] = useState(() => loadSessions())
  // The open game: { id, name, players, hands: [{ winner, points }] }.
  // Scores, levels and the hand log are always derived from `hands`.
  const [active, setActive] = useState(null)
  const derived = useMemo(() => (active ? replayLog(active.hands) : null), [active])

  function commit(next) {
    const { games, handLog, p1Level, p2Level, completed } = replayLog(next.hands)
    setActive(next)
    setSessions(upsertSession({
      id: next.id, name: next.name, players: next.players,
      p1Level, p2Level, games, handLog, completed,
      updatedAt: Date.now(),
    }))
  }

  function startNew(name, p1, p2) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    commit({ id, name, players: [p1, p2], hands: [] })
    setScreen('game')
  }

  function resumeSession(s) {
    setActive({
      id: s.id, name: s.name, players: s.players,
      hands: s.handLog.map(({ winner, points }) => ({ winner, points })),
    })
    setScreen('game')
  }

  const setHands = hands => commit({ ...active, hands })
  const addHand = (winner, points) => setHands([...active.hands, { winner, points }])
  const editHand = (idx, winner, points) =>
    setHands(active.hands.map((h, i) => (i === idx ? { winner, points } : h)))
  const deleteHand = idx => setHands(active.hands.filter((_, i) => i !== idx))

  if (screen === 'setup') return (
    <Setup onStart={startNew} onBack={() => setScreen('home')} />
  )

  if (screen === 'game' && active) return (
    <GameBoard
      players={active.players}
      sessionName={active.name}
      games={derived.games}
      handLog={derived.handLog}
      p1Level={derived.p1Level}
      p2Level={derived.p2Level}
      onAddHand={addHand}
      onEditHand={editHand}
      onDeleteHand={deleteHand}
      onExit={() => setScreen('home')}
    />
  )

  return (
    <Home
      sessions={sessions}
      onNew={() => setScreen('setup')}
      onResume={resumeSession}
      onDelete={id => setSessions(removeSession(id))}
    />
  )
}

export default App
