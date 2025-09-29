import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getStoredUser, setStoredUser, getIsAuthenticated, setIsAuthenticated } from '../utils/storage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser())
  const [isAuthenticated, setAuth] = useState(() => getIsAuthenticated())

  useEffect(() => {
    setStoredUser(user)
  }, [user])

  useEffect(() => {
    setIsAuthenticated(isAuthenticated)
  }, [isAuthenticated])

  const signup = async ({ name, email, password }) => {
    const newUser = { id: crypto.randomUUID(), name, email, password }
    setUser(newUser)
    setAuth(true)
    return newUser
  }

  const login = async ({ email, password }) => {
    const stored = getStoredUser()
    if (stored && stored.email === email && stored.password === password) {
      setUser(stored)
      setAuth(true)
      return stored
    }
    throw new Error('Invalid credentials')
  }

  const logout = () => {
    setAuth(false)
  }

  const value = useMemo(() => ({ user, isAuthenticated, signup, login, logout }), [user, isAuthenticated])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

