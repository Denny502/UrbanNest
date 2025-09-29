const USER_KEY = 'agentUser'
const AUTH_KEY = 'isAuthenticated'
const PROPERTIES_KEY = 'agentProperties'

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setStoredUser(user) {
  try {
    if (!user) localStorage.removeItem(USER_KEY)
    else localStorage.setItem(USER_KEY, JSON.stringify(user))
  } catch {}
}

export function getIsAuthenticated() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw === 'true'
  } catch {
    return false
  }
}

export function setIsAuthenticated(value) {
  try {
    localStorage.setItem(AUTH_KEY, value ? 'true' : 'false')
  } catch {}
}

export function getProperties() {
  try {
    const raw = localStorage.getItem(PROPERTIES_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function setProperties(properties) {
  try {
    localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties))
  } catch {}
}

export function upsertProperty(property) {
  const list = getProperties()
  const index = list.findIndex(p => p.id === property.id)
  const next = [...list]
  if (index >= 0) next[index] = property
  else next.unshift(property)
  setProperties(next)
  return next
}

export function deleteProperty(id) {
  const next = getProperties().filter(p => p.id !== id)
  setProperties(next)
  return next
}

