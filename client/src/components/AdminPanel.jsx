/**
 * AdminPanel.jsx
 * The admin's toolbar above a list: "Add …" and "Delete all", plus the area
 * where the add/edit form opens. Rendered only for admins; plain users and
 * visitors never see it.
 *
 * The page owns which record is being edited. This component just lays out
 * the buttons, the form slot and any error from the last action.
 */
import ConfirmButton from './ConfirmButton'
import './Admin.css'

function AdminPanel({ noun, count, isFormOpen, onAdd, onDeleteAll, error, children }) {
  return (
    <div className="admin-panel" aria-label={`Manage ${noun}s`}>
      <div className="admin-toolbar">
        <span className="admin-badge">Admin</span>
        <span className="admin-count">
          {count} {noun}
          {count === 1 ? '' : 's'}
        </span>
        <div className="admin-toolbar-actions">
          {!isFormOpen && (
            <button type="button" className="button button-small" onClick={onAdd}>
              + Add {noun}
            </button>
          )}
          {count > 0 && onDeleteAll && (
            <ConfirmButton label="Delete all" confirmLabel={`Delete all ${count}`} onConfirm={onDeleteAll} />
          )}
        </div>
      </div>
      {error && (
        <p className="form-alert" role="alert">
          {error}
        </p>
      )}
      {isFormOpen && <div className="admin-form-slot">{children}</div>}
    </div>
  )
}

export default AdminPanel
