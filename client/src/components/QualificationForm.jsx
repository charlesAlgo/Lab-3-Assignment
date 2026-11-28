/**
 * QualificationForm.jsx
 * Add / edit form for one education entry (qualification), admin only.
 * Pass `qualification` to edit it, or leave it out to create a new one.
 *
 * Required fields match the backend model (title, firstname, lastname, email,
 * completion, description). Institution and the start/end labels shown on
 * the timeline are optional.
 */
import FormField from './FormField'
import useForm, { EMAIL_PATTERN, isBlank } from '../hooks/useForm'
import { contactInfo, personalInfo } from '../data/portfolioData'

const [ownerFirst, ...ownerRest] = personalInfo.legalName.split(' ')

const toFormValues = (qualification) => ({
  title: qualification?.title || '',
  institution: qualification?.institution || '',
  firstname: qualification?.firstname || ownerFirst,
  lastname: qualification?.lastname || ownerRest.join(' '),
  email: qualification?.email || contactInfo.email,
  completion: qualification?.completion ? String(qualification.completion).slice(0, 10) : '',
  startYear: qualification?.startYear || '',
  endYear: qualification?.endYear || '',
  description: qualification?.description || '',
})

const toPayload = (values) =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [key, String(value).trim()]))

const validate = (values) => ({
  title: isBlank(values.title) ? 'Please enter the qualification name.' : undefined,
  firstname: isBlank(values.firstname) ? 'Please enter a first name.' : undefined,
  lastname: isBlank(values.lastname) ? 'Please enter a last name.' : undefined,
  email: EMAIL_PATTERN.test(values.email.trim()) ? undefined : 'Please enter a valid email address.',
  completion: values.completion ? undefined : 'Please choose a completion date.',
  description: isBlank(values.description) ? 'Please enter a description.' : undefined,
})

function QualificationForm({ qualification, onSave, onCancel }) {
  const isEdit = Boolean(qualification)
  const form = useForm(toFormValues(qualification), validate)

  const field = (name) => ({
    idPrefix: 'qualification',
    name,
    value: form.values[name],
    error: form.errors[name],
    onChange: form.handleChange,
  })

  return (
    <form onSubmit={form.handleSubmit((values) => onSave(toPayload(values)))} noValidate>
      <h2>{isEdit ? `Edit: ${qualification.title}` : 'Add a new qualification'}</h2>

      {form.serverError && (
        <p className="form-alert" role="alert">
          {form.serverError}
        </p>
      )}

      <div className="form-row">
        <FormField label="Qualification" required {...field('title')} />
        <FormField label="Institution" {...field('institution')} />
      </div>
      <div className="form-row">
        <FormField label="First Name" required {...field('firstname')} />
        <FormField label="Last Name" required {...field('lastname')} />
      </div>
      <div className="form-row">
        <FormField label="Email" type="email" required {...field('email')} />
        <FormField label="Completion Date" type="date" required {...field('completion')} />
      </div>
      <div className="form-row">
        <FormField label="Start (label)" hint='e.g. "2025" or "Completed"' {...field('startYear')} />
        <FormField label="End (label)" hint='e.g. "2028 (expected)"' {...field('endYear')} />
      </div>
      <FormField label="Description" multiline required {...field('description')} />

      <div className="form-actions">
        <button type="button" className="button button-outline" onClick={onCancel} disabled={form.submitting}>
          Cancel
        </button>
        <button type="submit" className="button" disabled={form.submitting}>
          {form.submitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Qualification'}
        </button>
      </div>
    </form>
  )
}

export default QualificationForm
