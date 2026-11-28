/**
 * Messages.jsx
 * Admin-only page: every message sent through the Contact form, read from
 * MongoDB (GET /api/contacts, which the server only answers for an admin).
 * The admin can add, edit, delete one, or delete all - full CRUD on Contact.
 */
import { useState } from 'react'
import AdminPanel from '../components/AdminPanel'
import ConfirmButton from '../components/ConfirmButton'
import ContactForm from '../components/ContactForm'
import { contactsApi } from '../api'
import useCollection from '../hooks/useCollection'
import '../components/Admin.css'
import './Messages.css'

const formatDateTime = (value) =>
  value ? new Date(value).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' }) : ''

function Messages() {
  const contacts = useCollection(contactsApi)
  // null = form closed, 'new' = adding, otherwise the contact being edited
  const [editing, setEditing] = useState(null)
  const [actionError, setActionError] = useState('')

  const closeForm = () => setEditing(null)

  const saveContact = async (values) => {
    if (editing === 'new') await contacts.create(values)
    else await contacts.update(editing._id, values)
    closeForm()
  }

  const runAction = async (action) => {
    setActionError('')
    try {
      await action()
    } catch (err) {
      setActionError(err.message)
    }
  }

  const openEditor = (target) => {
    setActionError('')
    setEditing(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="page container">
      <h1 className="page-title">Messages</h1>
      <p className="page-intro">Messages sent through the Contact form. Only the admin can see this page.</p>

      <AdminPanel
        noun="message"
        count={contacts.items.length}
        isFormOpen={editing !== null}
        onAdd={() => openEditor('new')}
        onDeleteAll={() => runAction(contacts.removeAll)}
        error={actionError}
      >
        <ContactForm
          key={editing === 'new' ? 'new' : editing?._id}
          contact={editing === 'new' ? null : editing}
          onSave={saveContact}
          onCancel={closeForm}
        />
      </AdminPanel>

      {contacts.loading && <p className="status-message">Loading messages…</p>}
      {contacts.error && (
        <p className="status-message is-error" role="alert">
          Could not load messages: {contacts.error}
        </p>
      )}
      {!contacts.loading && !contacts.error && contacts.items.length === 0 && (
        <p className="status-message">No messages yet.</p>
      )}

      <ul className="message-list">
        {contacts.items.map((contact) => (
          <li key={contact._id} className="message-card">
            <div className="message-header">
              <h2 className="message-name">
                {contact.firstname} {contact.lastname}
              </h2>
              <time className="message-date" dateTime={contact.created}>
                {formatDateTime(contact.created)}
                {contact.updated && ' (edited)'}
              </time>
            </div>
            <p className="message-meta">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              {contact.phone && <span> · {contact.phone}</span>}
            </p>
            {contact.message && <p className="message-body">{contact.message}</p>}
            <div className="record-actions">
              <button type="button" className="button button-small button-outline" onClick={() => openEditor(contact)}>
                Edit
              </button>
              <ConfirmButton onConfirm={() => runAction(() => contacts.remove(contact._id))} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Messages
