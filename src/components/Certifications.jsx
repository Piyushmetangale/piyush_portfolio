import Section from './Section.jsx'
import { certifications } from '../data/portfolio.js'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid">
        {certifications.map((c) => (
          <article key={c.name} className="card">
            <p className="meta">{c.duration}</p>
            <h3>{c.name}</h3>
            <p className="accent">{c.organization}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
