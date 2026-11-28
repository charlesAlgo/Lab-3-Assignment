/**
 * EducationItem.jsx
 * One entry on the Education timeline: qualification, institution, dates and
 * a short note. Reads a qualification document from the database.
 *
 * The date shown is the start/end labels when present ("2025 – 2028
 * (expected)", "Completed"), otherwise the completion date's year.
 * `children` holds the admin's Edit / Delete buttons.
 */
function dateLabel({ startYear, endYear, completion }) {
  if (startYear && endYear) return startYear === endYear ? endYear : `${startYear} – ${endYear}`
  if (endYear || startYear) return endYear || startYear
  return completion ? String(new Date(completion).getUTCFullYear()) : ''
}

function EducationItem({ qualification, children }) {
  const { title, institution, description } = qualification

  return (
    <li className="education-item">
      <span className="education-dot" aria-hidden="true" />
      <div className="education-card">
        <p className="education-dates">{dateLabel(qualification)}</p>
        <h2 className="education-qualification">{title}</h2>
        {institution && <p className="education-institution">{institution}</p>}
        <p className="education-details">{description}</p>
        {children}
      </div>
    </li>
  )
}

export default EducationItem
