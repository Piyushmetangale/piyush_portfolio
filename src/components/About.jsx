import Section from './Section.jsx'
import { profile } from '../data/portfolio.js'
import '../styles/About.css'

export default function About() {
  const facts = [
    ['Name', profile.name],
    ['Location', profile.location],
    ['Studying', 'B.Tech, Information Technology'],
    ['Diploma', 'Computer Science and Engineering'],
  ]
  return (
    <Section id="about" title="About Me">
      <div className="about-grid">
        <p className="about-text">{profile.introduction}</p>
        <dl className="card facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
