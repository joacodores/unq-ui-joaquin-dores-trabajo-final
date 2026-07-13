const STORAGE_KEY = 'palabras-encadenadas-leaderboard'
const MAX_ENTRIES = 10

export function getLeaderboard() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveScore(score, words) {
  const entries = getLeaderboard()
  const newEntry = {
    score,
    words: words.length,
    date: new Date().toLocaleDateString('es-AR')
  }
  const updated = [...entries, newEntry]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_ENTRIES)

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}
