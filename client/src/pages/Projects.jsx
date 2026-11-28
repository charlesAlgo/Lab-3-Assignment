/**
 * Projects.jsx
 * Projects page. The projects come from MongoDB (GET /api/projects).
 *
 * Everyone can view them. An admin also gets the toolbar to add a project,
 * and Edit / Delete buttons on every card. Each change is sent to the API
 * first and the list updates only once the server has saved it.
 */
import { useState } from 'react'
import AdminPanel from '../components/AdminPanel'
import ConfirmButton from '../components/ConfirmButton'
import ProjectCard from '../components/ProjectCard'
import ProjectForm from '../components/ProjectForm'
import { projectsApi } from '../api'
import { useAuth } from '../context/authContext'
import useCollection from '../hooks/useCollection'
import '../components/Admin.css'
import './Projects.css'

// editing: null = form closed, 'new' = adding, otherwise the project being edited
function Projects() {
  const { isAdmin } = useAuth()
  const projects = useCollection(projectsApi)
  const [editing, setEditing] = useState(null)
  const [actionError, setActionError] = useState('')

  const closeForm = () => setEditing(null)

  const saveProject = async (values) => {
    if (editing === 'new') await projects.create(values)
    else await projects.update(editing._id, values)
    closeForm() // errors are thrown back to the form, which shows them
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
      <h1 className="page-title">Projects</h1>
      <p className="page-intro">
        A selection of current and past projects, with my role in each and what it achieved.
      </p>

      {isAdmin && (
        <AdminPanel
          noun="project"
          count={projects.items.length}
          isFormOpen={editing !== null}
          onAdd={() => openEditor('new')}
          onDeleteAll={() => runAction(projects.removeAll)}
          error={actionError}
        >
          <ProjectForm
            key={editing === 'new' ? 'new' : editing?._id}
            project={editing === 'new' ? null : editing}
            onSave={saveProject}
            onCancel={closeForm}
          />
        </AdminPanel>
      )}

      {projects.loading && <p className="status-message">Loading projects…</p>}
      {projects.error && (
        <p className="status-message is-error" role="alert">
          Could not load projects: {projects.error}
        </p>
      )}
      {!projects.loading && !projects.error && projects.items.length === 0 && (
        <p className="status-message">No projects yet.</p>
      )}

      <div className="projects-grid">
        {projects.items.map((project) => (
          <ProjectCard key={project._id} project={project}>
            {isAdmin && (
              <div className="record-actions">
                <button type="button" className="button button-small button-outline" onClick={() => openEditor(project)}>
                  Edit
                </button>
                <ConfirmButton onConfirm={() => runAction(() => projects.remove(project._id))} />
              </div>
            )}
          </ProjectCard>
        ))}
      </div>
    </section>
  )
}

export default Projects
