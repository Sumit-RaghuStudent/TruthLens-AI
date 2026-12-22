const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'

export async function checkHealth() {
  const response = await fetch(`${API_BASE}/health`)
  if (!response.ok) throw new Error('Backend is not responding')
  return response.json()
}

export async function analyzeMedia(file) {
  const body = new FormData()
  body.append('file', file)
  const response = await fetch(`${API_BASE}/api/analyze`, { method: 'POST', body })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.detail || 'Analysis failed')
  return data
}
