/**
 * ProjectCard.jsx
 * Displays one project from the database: image, title, my role, a short
 * description, the outcome and the technologies used. Optional fields are
 * simply left out when a project does not have them.
 *
 * `children` is rendered at the bottom of the card - the Projects page uses
 * it for the admin's Edit / Delete buttons.
 */
const publicPath = import.meta.env.BASE_URL

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', timeZone: 'UTC' }) : ''

function ProjectCard({ project, children }) {
  const technologies = project.technologies || []

  return (
    <article className="project-card">
      {project.image && (
        <img
          className="project-image"
          src={`${publicPath}${project.image}`}
          alt={`Screenshot of the ${project.title} project`}
          width="640"
          height="360"
          loading="lazy"
        />
      )}
      <div className="project-body">
        <h2 className="project-title">{project.title}</h2>
        {project.completion && <p className="project-date">Completed {formatDate(project.completion)}</p>}
        {project.role && (
          <p className="project-role">
            <strong>Role:</strong> {project.role}
          </p>
        )}
        <p>{project.description}</p>
        {project.outcome && (
          <p className="project-outcome">
            <strong>Outcome:</strong> {project.outcome}
          </p>
        )}
        {technologies.length > 0 && (
          <ul className="project-tags" aria-label="Technologies used">
            {technologies.map((technologyName) => (
              <li key={technologyName}>{technologyName}</li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </article>
  )
}

export default ProjectCard
