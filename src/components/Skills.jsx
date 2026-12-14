import Section from './Section.jsx'
import { skills, projects, experience } from '../data/portfolio.js'
import '../styles/Skills.css'

// The bar is based on real data: how many listed projects and internships use the skill.
const aliases = { HTML5: 'HTML', CSS3: 'CSS' }
const work = [...projects.map((p) => p.tech), ...experience.map((e) => e.tags)]
const countUses = (skill) => work.filter((list) => list.includes(aliases[skill] || skill)).length

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <p className="muted skills-note">Bars show how many of my projects and internships use each skill.</p>
      <div className="grid">
        {Object.entries(skills).map(([group, list]) => (
          <article key={group} className="card">
            <h3>{group}</h3>
            <ul className="skill-list">
              {list.map((skill) => {
                const uses = countUses(skill)
                return (
                  <li key={skill}>
                    <div className="skill-row">
                      <span>{skill}</span>
                      {uses > 0 && <small>{uses} {uses === 1 ? 'use' : 'uses'}</small>}
                    </div>
                    {uses > 0 && (
                      <div className="bar">
                        <div style={{ width: `${Math.min(uses, 4) * 25}%` }} />
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
