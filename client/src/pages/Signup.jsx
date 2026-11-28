/**
 * Signup.jsx
 * Registration form. Creates the account (POST /api/users), then signs the
 * new user straight in. Every new account gets the "user" role - it can view
 * the portfolio but not change it. Only the seeded admin can manage content.
 */
import { Link, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import { useAuth } from '../context/authContext'
import useForm, { EMAIL_PATTERN, isBlank } from '../hooks/useForm'
import './Auth.css'

const emptySignup = { name: '', email: '', password: '', confirmPassword: '' }

const validate = (values) => ({
  name: isBlank(values.name) ? 'Please enter your name.' : undefined,
  email: EMAIL_PATTERN.test(values.email.trim()) ? undefined : 'Please enter a valid email address.',
  password: values.password.length < 6 ? 'Password must be at least 6 characters.' : undefined,
  confirmPassword:
    values.confirmPassword !== values.password ? 'The two passwords do not match.' : undefined,
})

function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const form = useForm(emptySignup, validate)

  const onSubmit = form.handleSubmit(async ({ name, email, password }) => {
    await signup({ name: name.trim(), email: email.trim(), password })
    navigate('/', { replace: true })
  })

  const field = (name) => ({
    idPrefix: 'signup',
    name,
    value: form.values[name],
    error: form.errors[name],
    onChange: form.handleChange,
    required: true,
  })

  return (
    <section className="page container auth-page">
      <div className="auth-card">
        <h1 className="page-title">Sign Up</h1>
        <p className="auth-intro">Create an account to sign in to the portfolio.</p>

        {form.serverError && (
          <p className="form-alert" role="alert">
            {form.serverError}
          </p>
        )}

        <form onSubmit={onSubmit} noValidate>
          <FormField label="Full Name" autoComplete="name" {...field('name')} />
          <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
          <FormField
            label="Password"
            type="password"
            autoComplete="new-password"
            hint="At least 6 characters."
            {...field('password')}
          />
          <FormField
            label="Confirm Password"
            type="password"
            autoComplete="new-password"
            {...field('confirmPassword')}
          />
          <button type="submit" className="button auth-submit" disabled={form.submitting}>
            {form.submitting ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </section>
  )
}

export default Signup
