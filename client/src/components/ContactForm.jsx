/**
 * ContactForm.jsx
 * Admin form for editing a saved contact message, used on the Messages page.
 * The visitor-facing form on the Contact page creates messages; this one
 * updates them. Field names match the Contact model directly.
 */
import FormField from './FormField'
import useForm, { EMAIL_PATTERN, isBlank } from '../hooks/useForm'

const toFormValues = (contact) => ({
  firstname: contact?.firstname || '',
  lastname: contact?.lastname || '',
  email: contact?.email || '',
  phone: contact?.phone || '',
  message: contact?.message || '',
})

const validate = (values) => ({
  firstname: isBlank(values.firstname) ? 'Please enter a first name.' : undefined,
  lastname: isBlank(values.lastname) ? 'Please enter a last name.' : undefined,
  email: EMAIL_PATTERN.test(values.email.trim()) ? undefined : 'Please enter a valid email address.',
})

const toPayload = (values) =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]))

function ContactForm({ contact, onSave, onCancel }) {
  const isEdit = Boolean(contact)
  const form = useForm(toFormValues(contact), validate)

  const field = (name) => ({
    idPrefix: 'message',
    name,
    value: form.values[name],
    error: form.errors[name],
    onChange: form.handleChange,
  })

  return (
    <form onSubmit={form.handleSubmit((values) => onSave(toPayload(values)))} noValidate>
      <h2>{isEdit ? `Edit message from ${contact.firstname} ${contact.lastname}` : 'Add a contact'}</h2>

      {form.serverError && (
        <p className="form-alert" role="alert">
          {form.serverError}
        </p>
      )}

      <div className="form-row">
        <FormField label="First Name" required {...field('firstname')} />
        <FormField label="Last Name" required {...field('lastname')} />
      </div>
      <div className="form-row">
        <FormField label="Email" type="email" required {...field('email')} />
        <FormField label="Phone" type="tel" {...field('phone')} />
      </div>
      <FormField label="Message" multiline {...field('message')} />

      <div className="form-actions">
        <button type="button" className="button button-outline" onClick={onCancel} disabled={form.submitting}>
          Cancel
        </button>
        <button type="submit" className="button" disabled={form.submitting}>
          {form.submitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Contact'}
        </button>
      </div>
    </form>
  )
}

export default ContactForm
