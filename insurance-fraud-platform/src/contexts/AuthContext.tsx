import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

export type UserRole = 'user' | 'investigator' | 'admin'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  verified: boolean
  mfaEnabled?: boolean
  avatar?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string, remember?: boolean) => Promise<{ success: boolean; requiresOTP?: boolean; requires2FA?: boolean; error?: string }>
  signup: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  verifyOTP: (code: string) => Promise<{ success: boolean; error?: string }>
  verify2FA: (code: string) => Promise<{ success: boolean; error?: string }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEYS = {
  TOKEN: 'fraudguard_token',
  USER: 'fraudguard_user',
  REMEMBER: 'fraudguard_remember',
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [pendingAuth, setPendingAuth] = useState<{ email: string; user: User } | null>(null)

  const persistAuth = useCallback((userData: User, authToken: string, remember: boolean) => {
    setUser(userData)
    setToken(authToken)
    if (remember) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, authToken)
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData))
      localStorage.setItem(STORAGE_KEYS.REMEMBER, 'true')
    } else {
      sessionStorage.setItem(STORAGE_KEYS.TOKEN, authToken)
      sessionStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData))
    }
  }, [])

  const loadStoredAuth = useCallback(() => {
    const remember = localStorage.getItem(STORAGE_KEYS.REMEMBER) === 'true'
    const storedToken = remember ? localStorage.getItem(STORAGE_KEYS.TOKEN) : sessionStorage.getItem(STORAGE_KEYS.TOKEN)
    const storedUser = remember ? localStorage.getItem(STORAGE_KEYS.USER) : sessionStorage.getItem(STORAGE_KEYS.USER)

    if (storedToken && storedUser) {
      try {
        const userData = JSON.parse(storedUser) as User
        setToken(storedToken)
        setUser(userData)
      } catch {
        localStorage.clear()
        sessionStorage.clear()
      }
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    loadStoredAuth()
  }, [loadStoredAuth])

  const login = useCallback(async (email: string, password: string, remember = false) => {
    await new Promise(r => setTimeout(r, 800))
    
    const mockUser: User = {
      id: '1',
      email,
      name: email.split('@')[0],
      role: email.includes('admin') ? 'admin' : email.includes('investigator') ? 'investigator' : 'user',
      verified: false,
      mfaEnabled: email.includes('2fa') || email.includes('admin') || email.includes('investigator'),
    }

    if (password.length < 6) {
      return { success: false, error: 'Invalid credentials' }
    }

    if (!mockUser.verified && !email.includes('verified')) {
      setPendingAuth({ email, user: { ...mockUser, verified: true } })
      return { success: false, requiresOTP: true }
    }

    if (mockUser.mfaEnabled) {
      setPendingAuth({ email, user: mockUser })
      return { success: false, requires2FA: true }
    }

    const authToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ userId: mockUser.id, exp: Date.now() + 86400000 }))}.signature`
    persistAuth({ ...mockUser, verified: true }, authToken, remember)
    return { success: true }
  }, [persistAuth])

  const signup = useCallback(async (email: string, password: string, name: string) => {
    await new Promise(r => setTimeout(r, 800))
    if (password.length < 8) {
      return { success: false, error: 'Password must be at least 8 characters' }
    }
    setPendingAuth({
      email,
      user: {
        id: Date.now().toString(),
        email,
        name,
        role: 'user',
        verified: false,
      },
    })
    return { success: true }
  }, [])

  const verifyOTP = useCallback(async (code: string) => {
    await new Promise(r => setTimeout(r, 600))
    if (code.length !== 6 || !/^\d+$/.test(code)) {
      return { success: false, error: 'Invalid verification code' }
    }
    if (!pendingAuth) return { success: false, error: 'Session expired' }
    
    const authToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ userId: pendingAuth.user.id, exp: Date.now() + 86400000 }))}.signature`
    const verifiedUser = { ...pendingAuth.user, verified: true }
    persistAuth(verifiedUser, authToken, true)
    setPendingAuth(null)
    return { success: true }
  }, [pendingAuth, persistAuth])

  const verify2FA = useCallback(async (code: string) => {
    await new Promise(r => setTimeout(r, 600))
    if (code.length !== 6 || !/^\d+$/.test(code)) {
      return { success: false, error: 'Invalid 2FA code' }
    }
    if (!pendingAuth) return { success: false, error: 'Session expired' }
    
    const authToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ userId: pendingAuth.user.id, exp: Date.now() + 86400000 }))}.signature`
    persistAuth({ ...pendingAuth.user, verified: true }, authToken, true)
    setPendingAuth(null)
    return { success: true }
  }, [pendingAuth, persistAuth])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    setPendingAuth(null)
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER)
    localStorage.removeItem(STORAGE_KEYS.REMEMBER)
    sessionStorage.clear()
  }, [])

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, signup, logout, verifyOTP, verify2FA }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
