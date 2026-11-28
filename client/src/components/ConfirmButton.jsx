/**
 * ConfirmButton.jsx
 * A destructive button that asks "Are you sure?" inline before acting, so a
 * delete is never one accidental click away. (Inline instead of
 * window.confirm, which blocks the page and cannot be styled.)
 */
import { useState } from 'react'
import './Admin.css'

function ConfirmButton({ label = 'Delete', confirmLabel = 'Yes, delete', onConfirm, className = '' }) {
  const [asking, setAsking] = useState(false)
  const [busy, setBusy] = useState(false)

  if (!asking) {
    return (
      <button type="button" className={`button button-small button-danger ${className}`} onClick={() => setAsking(true)}>
        {label}
      </button>
    )
  }

  const confirm = async () => {
    setBusy(true)
    try {
      await onConfirm()
    } finally {
      setBusy(false)
      setAsking(false)
    }
  }

  return (
    <span className="confirm-inline" role="group" aria-label="Confirm delete">
      <span className="confirm-question">Are you sure?</span>
      <button type="button" className="button button-small button-danger" onClick={confirm} disabled={busy}>
        {busy ? 'Deleting…' : confirmLabel}
      </button>
      <button type="button" className="button button-small button-outline" onClick={() => setAsking(false)} disabled={busy}>
        Cancel
      </button>
    </span>
  )
}

export default ConfirmButton
