/**
 * Education.jsx
 * Education page: qualifications from MongoDB (GET /api/qualifications) shown
 * as a vertical timeline, most recently added first.
 *
 * Everyone can view. An admin can add, edit and delete qualifications here.
 */
import { useState } from 'react'
import AdminPanel from '../components/AdminPanel'
import ConfirmButton from '../components/ConfirmButton'
import EducationItem from '../components/EducationItem'
import QualificationForm from '../components/QualificationForm'
import { qualificationsApi } from '../api'
import { useAuth } from '../context/authContext'
import useCollection from '../hooks/useCollection'
import '../components/Admin.css'
import './Education.css'

function Education() {
  const { isAdmin } = useAuth()
  const qualifications = useCollection(qualificationsApi)
  // null = form closed, 'new' = adding, otherwise the qualification being edited
  const [editing, setEditing] = useState(null)
  const [actionError, setActionError] = useState('')

  const closeForm = () => setEditing(null)

  const saveQualification = async (values) => {
    if (editing === 'new') await qualifications.create(values)
    else await qualifications.update(editing._id, values)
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
      <h1 className="page-title">Education</h1>
      <p className="page-intro">My educational and professional qualifications.</p>

      {isAdmin && (
        <AdminPanel
          noun="qualification"
          count={qualifications.items.length}
          isFormOpen={editing !== null}
          onAdd={() => openEditor('new')}
          onDeleteAll={() => runAction(qualifications.removeAll)}
          error={actionError}
        >
          <QualificationForm
            key={editing === 'new' ? 'new' : editing?._id}
            qualification={editing === 'new' ? null : editing}
            onSave={saveQualification}
            onCancel={closeForm}
          />
        </AdminPanel>
      )}

      {qualifications.loading && <p className="status-message">Loading qualifications…</p>}
      {qualifications.error && (
        <p className="status-message is-error" role="alert">
          Could not load qualifications: {qualifications.error}
        </p>
      )}
      {!qualifications.loading && !qualifications.error && qualifications.items.length === 0 && (
        <p className="status-message">No qualifications yet.</p>
      )}

      <ol className="education-timeline">
        {qualifications.items.map((qualification) => (
          <EducationItem key={qualification._id} qualification={qualification}>
            {isAdmin && (
              <div className="record-actions">
                <button
                  type="button"
                  className="button button-small button-outline"
                  onClick={() => openEditor(qualification)}
                >
                  Edit
                </button>
                <ConfirmButton onConfirm={() => runAction(() => qualifications.remove(qualification._id))} />
              </div>
            )}
          </EducationItem>
        ))}
      </ol>
    </section>
  )
}

export default Education
