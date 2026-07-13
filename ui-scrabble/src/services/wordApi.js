const API_URL = 'https://word-api-hmlg.vercel.app'

export async function validateWord(word) {
  const res = await fetch(`${API_URL}/api/validate?word=${encodeURIComponent(word)}`)

  if (!res.ok) {
    throw new Error('No se pudo conectar con el diccionario')
  }

  const data = await res.json()
  return data.exists
}
