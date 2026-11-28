/**
 * Contact.jsx
 * Contact page: a panel with my contact details and a message form.
 *
 * Assignment 3: the form now saves to MongoDB through POST /api/contacts
 * (public - visitors do not need an account to send a message). The
 * thank-you message and the redirect to Home only happen once the server has
 * confirmed the save; if it fails, the error is shown and nothing is lost.
 * The admin reads and manages the messages on the Messages page.
 */
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import { contactsApi } from '../api'
import useForm, { EMAIL_PATTERN, isBlank } from '../hooks/useForm'
import { contactInfo } from '../data/portfolioData'
import './Contact.css'

// Starting (empty) value for every form field
const emptyContactForm = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  emailAddress: '',
  message: '',
}

// How long the thank-you message shows before redirecting (milliseconds)
const REDIRECT_DELAY_MS = 3000

const PHONE_PATTERN = /^[0-9+()\-\s]{7,20}$/

/**
 * Checks the form values and returns error messages keyed by field name.
 * No messages means the form is valid.
 */
function validateContactForm(values) {
  const phone = values.phoneNumber.trim()
  return {
    firstName: isBlank(values.firstName) ? 'Please enter your first name.' : undefined,
    lastName: isBlank(values.lastName) ? 'Please enter your last name.' : undefined,
    phoneNumber: phone && !PHONE_PATTERN.test(phone) ? 'Please enter a valid phone number.' : undefined,
    emailAddress: EMAIL_PATTERN.test(values.emailAddress.trim()) ? undefined : 'Please enter a valid email address.',
    message: values.message.trim().length < 10 ? 'Your message should be at least 10 characters.' : undefined,
  }
}

/** The form's field names -> the Contact model's field names. */
const toContactPayload = (values) => ({
  firstname: values.firstName.trim(),
  lastname: values.lastName.trim(),
  email: values.emailAddress.trim(),
  phone: values.phoneNumber.trim(),
  message: values.message.trim(),
})

function Contact() {
  const navigate = useNavigate()
  const form = useForm(emptyContactForm, validateContactForm)
  // The saved contact returned by the API, shown back in the thank-you note
  const [savedContact, setSavedContact] = useState(null)

  // After a successful save, wait briefly then send the user to Home.
  // The cleanup cancels the timer if the user leaves the page first.
  useEffect(() => {
    if (!savedContact) return undefined
    const redirectTimer = setTimeout(() => navigate('/'), REDIRECT_DELAY_MS)
    return () => clearTimeout(redirectTimer)
  }, [savedContact, navigate])

  const handleFormSubmit = form.handleSubmit(async (values) => {
    const saved = await contactsApi.create(toContactPayload(values))
    setSavedContact(saved)
    form.reset()
  })

  const field = (name) => ({
    idPrefix: 'contact',
    name,
    value: form.values[name],
    error: form.errors[name],
    onChange: form.handleChange,
  })

  return (
    <section className="page container">
      <h1 className="page-title">Contact Me</h1>
      <p className="page-intro">
        Have a question or an opportunity? Get in touch using the details or the form below.
      </p>

      <div className="contact-layout">
        <aside className="contact-panel" aria-labelledby="contact-panel-heading">
          <h2 id="contact-panel-heading">Contact Information</h2>
          <ul className="contact-details">
            <li>
              <span className="contact-label">Email</span>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </li>
            <li>
              <span className="contact-label">Phone</span>
              <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`}>{contactInfo.phone}</a>
            </li>
            <li>
              <span className="contact-label">Location</span>
              <span>{contactInfo.location}</span>
            </li>
            <li>
              <span className="contact-label">GitHub</span>
              <a href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer">
                {contactInfo.githubUrl.replace('https://', '')}
              </a>
            </li>
            <li>
              <span className="contact-label">Agency</span>
              <a href={contactInfo.websiteUrl} target="_blank" rel="noopener noreferrer">
                {contactInfo.websiteUrl.replace('https://', '')}
              </a>
            </li>
            <li>
              <span className="contact-label">LinkedIn</span>
              <a href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
                View profile
              </a>
            </li>
          </ul>
        </aside>

        <div className="contact-form-wrapper">
          {savedContact ? (
            <div className="contact-success" role="status">
              <h2>Thank you, {savedContact.firstname}!</h2>
              <p>
                Your message has been saved. I&apos;ll reply to <strong>{savedContact.email}</strong> as soon as
                possible.
              </p>
              <p className="contact-redirect-note">Taking you back to the Home page…</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleFormSubmit} noValidate>
              {form.serverError && (
                <p className="form-alert" role="alert">
                  Your message could not be sent: {form.serverError}
                </p>
              )}
              <div className="form-row">
                <FormField label="First Name" autoComplete="given-name" required {...field('firstName')} />
                <FormField label="Last Name" autoComplete="family-name" required {...field('lastName')} />
              </div>
              <div className="form-row">
                <FormField label="Contact Number" type="tel" autoComplete="tel" {...field('phoneNumber')} />
                <FormField
                  label="Email Address"
                  type="email"
                  autoComplete="email"
                  required
                  {...field('emailAddress')}
                />
              </div>
              <FormField label="Message" multiline required {...field('message')} />
              <button type="submit" className="button contact-submit" disabled={form.submitting}>
                {form.submitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
