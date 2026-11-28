/**
 * AuthProvider.jsx
 * App-wide authentication state: who is signed in, their role, and the token.
 *
 * State lives in a reducer so every change goes through one of three named
 * actions, and any component can read it with useAuth() (see authContext.js):
 *
 *   const { user, isAdmin, signin, signup, signout } = useAuth()
 *
 * The token is kept in localStorage so a page refresh does not sign the user
 * out. On load the saved token is checked against GET /auth/me - the server,
 * not the browser, decides whether the session and the role are still valid.
 */
import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { authApi } from '../api'
import { setAuthToken } from '../api/client'
import { AuthContext } from './authContext'

const STORAGE_KEY = 'portfolio.auth'

const readSaved = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    return saved?.token ? saved : null
  } catch {
    return null
  }
}

const writeSaved = (value) => {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // storage blocked (private window etc.) - the session just won't survive a refresh
  }
}

const saved = readSaved()
setAuthToken(saved?.token)

const initialState = {
  user: saved?.user || null,
  token: saved?.token || null,
  // "checking" until /auth/me confirms a saved token; "ready" otherwise
  status: saved ? 'checking' : 'ready',
}

function authReducer(state, action) {
  switch (action.type) {
    case 'SIGNED_IN':
      return { user: action.user, token: action.token, status: 'ready' }
    case 'USER_REFRESHED':
      return { ...state, user: action.user, status: 'ready' }
    case 'SIGNED_OUT':
      return { user: null, token: null, status: 'ready' }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Keep the API client and localStorage in step with the reducer.
  useEffect(() => {
    setAuthToken(state.token)
    writeSaved(state.token ? { token: state.token, user: state.user } : null)
  }, [state.token, state.user])

  // Validate a saved session once, on first load.
  useEffect(() => {
    if (initialState.status !== 'checking') return
    authApi
      .me()
      .then(({ user }) => dispatch({ type: 'USER_REFRESHED', user }))
      .catch(() => dispatch({ type: 'SIGNED_OUT' }))
  }, [])

  const signin = useCallback(async (email, password) => {
    const { token, user } = await authApi.signin(email, password)
    setAuthToken(token)
    dispatch({ type: 'SIGNED_IN', token, user })
    return user
  }, [])

  const signup = useCallback(
    async ({ name, email, password }) => {
      await authApi.signup({ name, email, password })
      return signin(email, password) // sign straight in after registering
    },
    [signin]
  )

  const signout = useCallback(async () => {
    try {
      await authApi.signout() // clears the server's cookie copy of the token
    } catch {
      // signing out locally is what matters; ignore a network error here
    }
    setAuthToken(null)
    dispatch({ type: 'SIGNED_OUT' })
  }, [])

  const value = useMemo(
    () => ({
      user: state.user,
      token: state.token,
      status: state.status,
      isSignedIn: Boolean(state.user),
      isAdmin: state.user?.role === 'admin',
      signin,
      signup,
      signout,
    }),
    [state, signin, signup, signout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

