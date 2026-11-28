/**
 * authContext.js
 * The context object and the useAuth() hook. Kept apart from AuthProvider
 * (AuthProvider.jsx) so that file only exports a component, which keeps
 * React fast refresh working.
 *
 *   const { user, isAdmin, signin, signup, signout } = useAuth()
 */
import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}
