/**
 * ProtectedRoute.jsx
 * Wraps a page that needs a signed-in user, and optionally a role.
 *
 *   <ProtectedRoute requireRole="admin"><Messages /></ProtectedRoute>
 *
 * Not signed in   -> sent to /signin, which returns here after signing in.
 * Wrong role      -> a "not authorized" message instead of the page.
 *
 * This only hides screens. The real protection is on the server, which checks
 * the JWT and role on every write.
 */
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/authContext'

function ProtectedRoute({ children, requireRole }) {
  const { user, status } = useAuth()
  const location = useLocation()

  if (status === 'checking') {
    return (
      <section className="page container">
        <p className="status-message">Checking your session…</p>
      </section>
    )
  }

  if (!user) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />
  }

  if (requireRole && user.role !== requireRole) {
    return (
      <section className="page container text-center">
        <h1 className="page-title">Not authorized</h1>
        <p className="page-intro">This page is only available to the site administrator.</p>
        <Link to="/" className="button">
          Back to Home
        </Link>
      </section>
    )
  }

  return children
}

export default ProtectedRoute
