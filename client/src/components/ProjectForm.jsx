/**
 * ProjectForm.jsx
 * Add / edit form for one project (admin only). The same form handles both:
 * pass `project` to edit it, or leave it out to create a new one.
 *
 * The required fields match the backend model (title, firstname, lastname,
 * email, completion, description). The display fields - role, outcome,
 * technologies and image - are optional.
 */
import FormField from './FormField'
import useForm, { EMAIL_PATTERN, isBlank } from '../hooks/useForm'
import { contactInfo, personalInfo } from '../data/portfolioData'

const [ownerFirst, ...ownerRest] = personalInfo.legalName.split(' ')

const toFormValues = (project) => ({
  title: project?.title || '',
  firstname: project?.firstname || ownerFirst,
  lastname: project?.lastname || ownerRest.join(' '),
  email: project?.email || contactInfo.email,
  completion: project?.completion ? String(project.completion).slice(0, 10) : '',
  description: project?.description || '',
  role: project?.role || '',
  outcome: project?.outcome || '',
  technologies: (project?.technologies || []).join(', '),
  image: project?.image || '',
})

const toPayload = (values) => ({
  ...values,
  title: values.title.trim(),
  firstname: values.firstname.trim(),
  lastname: values.lastname.trim(),
  email: values.email.trim(),
  description: values.description.trim(),
  technologies: values.technologies
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean),
})

const validate = (values) => ({
  title: isBlank(values.title) ? 'Please enter a title.' : undefined,
  firstname: isBlank(values.firstname) ? 'Please enter a first name.' : undefined,
  lastname: isBlank(values.lastname) ? 'Please enter a last name.' : undefined,
  email: EMAIL_PATTERN.test(values.email.trim()) ? undefined : 'Please enter a valid email address.',
  completion: values.completion ? undefined : 'Please choose a completion date.',
  description: isBlank(values.description) ? 'Please enter a description.' : undefined,
})

function ProjectForm({ project, onSave, onCancel }) {
  const isEdit = Boolean(project)
  const form = useForm(toFormValues(project), validate)

  const field = (name) => ({
    idPrefix: 'project',
    name,
    value: form.values[name],
    error: form.errors[name],
    onChange: form.handleChange,
  })

  return (
    <form onSubmit={form.handleSubmit((values) => onSave(toPayload(values)))} noValidate>
      <h2>{isEdit ? `Edit project: ${project.title}` : 'Add a new project'}</h2>

      {form.serverError && (
        <p className="form-alert" role="alert">
          {form.serverError}
        </p>
      )}

      <FormField label="Title" required {...field('title')} />
      <div className="form-row">
        <FormField label="First Name" required {...field('firstname')} />
        <FormField label="Last Name" required {...field('lastname')} />
      </div>
      <div className="form-row">
        <FormField label="Email" type="email" required {...field('email')} />
        <FormField label="Completion Date" type="date" required {...field('completion')} />
      </div>
      <FormField label="Description" multiline required {...field('description')} />
      <FormField label="My Role" {...field('role')} />
      <FormField label="Outcome" multiline {...field('outcome')} />
      <div className="form-row">
        <FormField label="Technologies" hint="Separate with commas, e.g. React, Node.js" {...field('technologies')} />
        <FormField label="Image path" hint="Relative to /public, e.g. images/project-1.svg" {...field('image')} />
      </div>

      <div className="form-actions">
        <button type="button" className="button button-outline" onClick={onCancel} disabled={form.submitting}>
          Cancel
        </button>
        <button type="submit" className="button" disabled={form.submitting}>
          {form.submitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Project'}
        </button>
      </div>
    </form>
  )
}

export default ProjectForm
