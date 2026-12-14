import Tags from './Tags.jsx'

export default function ProjectCard({ project }) {
  const { name, category, status, description, features, tech, github, demo } = project
  return (
    <article className="card project-card">
      <p className="meta">{category}</p>
      <h3>{name}</h3>
      {status && <span className="badge">{status}</span>}
      <p className="muted">{description}</p>
      {features && (
        <details>
          <summary>Key features ({features.length})</summary>
          <ul>
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </details>
      )}
      <Tags items={tech} />
      {(github || demo) && (
        <div className="buttons project-actions">
          {demo && <a className="btn" href={demo} target="_blank" rel="noreferrer">Live Demo</a>}
          {github && <a className="btn btn-outline" href={github} target="_blank" rel="noreferrer">GitHub</a>}
        </div>
      )}
    </article>
  )
}
