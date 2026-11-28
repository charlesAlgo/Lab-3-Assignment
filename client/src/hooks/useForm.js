/**
 * useForm.js
 * Controlled-form state used by every form on the site (contact, sign in,
 * sign up, project, qualification).
 *
 *   const form = useForm(initialValues, validate)
 *   <input name="email" value={form.values.email} onChange={form.handleChange} />
 *   <form onSubmit={form.handleSubmit(async (values) => { ...call the API... })}>
 *
 * validate(values) returns { fieldName: 'message' }; an empty object means
 * valid. While the submit callback runs, `submitting` is true. If it throws,
 * the message is shown as `serverError` (e.g. "Email already exists").
 */
import { useCallback, useState } from 'react'

export default function useForm(initialValues, validate = () => ({})) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  const handleChange = useCallback((event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    // clear that field's error as soon as the user starts fixing it
    setErrors((previous) => (previous[name] ? { ...previous, [name]: undefined } : previous))
    setServerError('')
  }, [])

  const reset = (nextValues = initialValues) => {
    setValues(nextValues)
    setErrors({})
    setServerError('')
  }

  const handleSubmit = (onValid) => async (event) => {
    event.preventDefault()
    const validationErrors = validate(values)
    const hasErrors = Object.values(validationErrors).some(Boolean)
    setErrors(validationErrors)
    if (hasErrors) return

    setSubmitting(true)
    setServerError('')
    try {
      await onValid(values)
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return { values, errors, submitting, serverError, handleChange, handleSubmit, reset, setValues }
}

// Shared validation helpers
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const isBlank = (value) => !String(value ?? '').trim()
