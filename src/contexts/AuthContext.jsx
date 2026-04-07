import { createContext, useContext, useMemo, useState } from 'react'
import { authService } from '../services/authService'
import { clearStoredAuth, getStoredAuth, setStoredAuth } from '../services/authStorage'
import { isAdminRole, isStudentRole, normalizeRole } from '../utils/roles'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getStoredAuth())

  const login = async (credentials) => {
    const data = await authService.login(credentials)
    setAuth(data)
    setStoredAuth(data)
    return data
  }

  const register = async (payload) => {
    const data = await authService.register(payload)
    return data
  }

  const logout = () => {
    setAuth(null)
    clearStoredAuth()
  }

  const value = useMemo(
    () => ({
      auth,
      role: normalizeRole(auth?.role),
      isAdmin: isAdminRole(auth?.role),
      isStudent: isStudentRole(auth?.role),
      isAuthenticated: Boolean(auth?.userId || auth?.token),
      login,
      register,
      logout,
    }),
    [auth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
