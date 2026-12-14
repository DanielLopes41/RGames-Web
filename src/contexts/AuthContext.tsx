import { createContext, useContext, useState, type ReactNode } from 'react'
import { api } from '../lib/api'
import type { AuthSession, UserRole } from '../types/rgames'

interface AuthContextValue {
  session: AuthSession | null
  login: (email: string, password: string) => Promise<void>
  registerCustomer: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function decodeJwtPayload(token: string): { sub?: string; role?: UserRole } {
  try {
    const [, payload] = token.split('.')
    if (!payload) return {}
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const decoded = JSON.parse(atob(normalized)) as {
      sub?: string
      role?: UserRole
    }
    return decoded
  } catch {
    return {}
  }
}

function loadInitialSession(): AuthSession | null {
  const token = localStorage.getItem('rgames:accessToken')
  if (!token) return null
  const decoded = decodeJwtPayload(token)
  return {
    accessToken: token,
    userId: decoded.sub ?? '',
    role: decoded.role ?? 'customer',
    email: localStorage.getItem('rgames:email') ?? undefined,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(loadInitialSession)

  async function login(email: string, password: string) {
    const response = await api.post<{ accessToken: string }>('/sessions', {
      email,
      password,
    })
    const accessToken = response.data.accessToken
    const decoded = decodeJwtPayload(accessToken)
    localStorage.setItem('rgames:accessToken', accessToken)
    localStorage.setItem('rgames:email', email)
    setSession({
      accessToken,
      userId: decoded.sub ?? '',
      role: decoded.role ?? 'customer',
      email,
    })
  }

  async function registerCustomer(email: string, password: string) {
    await api.post('/customer', { email, password })
  }

  function logout() {
    localStorage.removeItem('rgames:accessToken')
    localStorage.removeItem('rgames:email')
    setSession(null)
  }

  return (
    <AuthContext.Provider value={{ session, login, registerCustomer, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
