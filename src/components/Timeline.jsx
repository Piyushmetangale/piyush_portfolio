import Section from './Section.jsx'
import Tags from './Tags.jsx'
import '../styles/Timeline.css'

export default function Timeline({ id, title, items }) {
  return (
    <Section id={id} title={title}>
      <ol className="timeline">
        {items.map((item) => (
          <li key={item.title} className="timeline-item">
            <article className="card">
              <p className="meta">
                {item.duration}
                {item.location && ` · ${item.location}`}
              </p>
              <h3>{item.title}</h3>
              <p className="accent">{item.place}</p>
              {item.badge && <span className="badge">{item.badge}</span>}
              {item.description && <p className="muted">{item.description}</p>}
              {item.tags && <Tags items={item.tags} />}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
