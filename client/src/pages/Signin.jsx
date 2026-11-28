/**
 * Signin.jsx
 * Sign-in form. On success the user is signed in app-wide (AuthContext) and
 * sent back to the page they came from, or Home.
 */
import { Link, useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import { useAuth } from '../context/authContext'
import useForm, { EMAIL_PATTERN, isBlank } from '../hooks/useForm'
import './Auth.css'

const validate = (values) => ({
  email: EMAIL_PATTERN.test(values.email.trim()) ? undefined : 'Please enter a valid email address.',
  password: isBlank(values.password) ? 'Please enter your password.' : undefined,
})

function Signin() {
  const { signin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const returnTo = location.state?.from || '/'
  const form = useForm({ email: '', password: '' }, validate)

  const onSubmit = form.handleSubmit(async ({ email, password }) => {
    await signin(email.trim(), password)
    navigate(returnTo, { replace: true })
  })

  return (
    <section className="page container auth-page">
      <div className="auth-card">
        <h1 className="page-title">Sign In</h1>
        <p className="auth-intro">Welcome back. Sign in to continue.</p>

        {form.serverError && (
          <p className="form-alert" role="alert">
            {form.serverError}
          </p>
        )}

        <form onSubmit={onSubmit} noValidate>
          <FormField
            idPrefix="signin"
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.values.email}
            error={form.errors.email}
            onChange={form.handleChange}
            required
          />
          <FormField
            idPrefix="signin"
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.values.password}
            error={form.errors.password}
            onChange={form.handleChange}
            required
          />
          <button type="submit" className="button auth-submit" disabled={form.submitting}>
            {form.submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="auth-switch">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  )
}

export default Signin
