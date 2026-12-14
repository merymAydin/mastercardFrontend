import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useQueryClient } from '@tanstack/react-query'
import {
  clearAuthStorage,
  getStoredEmail,
  getStoredToken,
  setAuthStorage,
} from '../utils/storage'
import { getEmailFromToken, isTokenExpired } from '../utils/jwt'

interface AuthState {
  token: string | null
  userEmail: string | null
}

interface AuthContextValue extends AuthState {
  isAuthenticated: boolean
  loginSuccess: (token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function readInitialAuth(): AuthState {
  const token = getStoredToken()
  if (!token || isTokenExpired(token)) {
    if (token) clearAuthStorage()
    return { token: null, userEmail: null }
  }
  return { token, userEmail: getStoredEmail() ?? getEmailFromToken(token) }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [auth, setAuth] = useState<AuthState>(readInitialAuth)

  const loginSuccess = useCallback(
    (token: string) => {
      const userEmail = getEmailFromToken(token)
      setAuthStorage(token, userEmail)
      setAuth({ token, userEmail })
      // Avoid showing data cached for a previous session.
      queryClient.clear()
    },
    [queryClient],
  )

  const logout = useCallback(() => {
    clearAuthStorage()
    setAuth({ token: null, userEmail: null })
    queryClient.clear()
    window.location.assign('/login')
  }, [queryClient])

  const value = useMemo<AuthContextValue>(
    () => ({
      ...auth,
      isAuthenticated: Boolean(auth.token),
      loginSuccess,
      logout,
    }),
    [auth, loginSuccess, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
