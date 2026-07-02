import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { login as loginRequest } from '../api/auth'
import { getCurrentUser } from '../api/users'
import type { User } from '../types'
import { getToken, removeToken, setToken } from '../utils/storage'

interface AuthContextValue {
  token: string | null
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  loadUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => getToken())
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const logout = useCallback(() => {
    removeToken()
    setTokenState(null)
    setUser(null)
  }, [])

  const loadUser = useCallback(async () => {
    const storedToken = getToken()
    if (!storedToken) {
      setUser(null)
      setTokenState(null)
      return
    }

    try {
      const currentUser = await getCurrentUser()
      setTokenState(storedToken)
      setUser(currentUser)
    } catch {
      logout()
    }
  }, [logout])

  useEffect(() => {
    void (async () => {
      setIsLoading(true)
      await loadUser()
      setIsLoading(false)
    })()
  }, [loadUser])

  const login = useCallback(
    async (email: string, password: string) => {
      const { token: newToken } = await loginRequest({ email, password })
      setToken(newToken)
      setTokenState(newToken)
      const currentUser = await getCurrentUser()
      setUser(currentUser)
    },
    [],
  )

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      isLoading,
      login,
      logout,
      loadUser,
    }),
    [token, user, isLoading, login, logout, loadUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider')
  }
  return context
}
