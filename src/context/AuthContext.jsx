import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import * as api from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.restoreSession().then((u) => {
      setUser(u)
      setLoading(false)
    })
  }, [])

  const login = useCallback(async (email, password) => {
    const { user } = await api.login(email, password)
    setUser(user)
    return user
  }, [])

  const logout = useCallback(async () => {
    await api.logout()
    setUser(null)
  }, [])

  const changePassword = useCallback(async (currentPassword, newPassword) => (
    api.changePassword(currentPassword, newPassword)
  ), [])

  return <AuthContext.Provider value={{ user, loading, login, logout, changePassword }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)

export const homeForRole = (role) => ({ customer: '/home', admin: '/home', rider: '/rider' }[role] || '/login')