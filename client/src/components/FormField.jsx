/**
 * FormField.jsx
 * A labelled input (or textarea when "multiline" is set) with an inline
 * error message. Shared by every form so they all look and behave the same.
 * Styles live in Forms.css.
 */
import './Forms.css'

function FormField({ label, name, error, idPrefix = 'field', multiline = false, required = false, hint, ...inputProps }) {
  const fieldId = `${idPrefix}-${name}`
  const errorId = `${fieldId}-error`
  const hintId = `${fieldId}-hint`
  const InputElement = multiline ? 'textarea' : 'input'
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined

  return (
    <div className={`form-field ${error ? 'has-error' : ''}`}>
      <label htmlFor={fieldId}>
        {label}
        {required && <span className="required-mark"> *</span>}
      </label>
      <InputElement
        id={fieldId}
        name={name}
        rows={multiline ? 5 : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        required={required}
        {...inputProps}
      />
      {hint && !error && (
        <p id={hintId} className="form-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="form-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
