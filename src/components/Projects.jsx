import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects, profile } from '../data/portfolio.js'
import '../styles/Projects.css'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      <p className="more">
        <a href={profile.github} target="_blank" rel="noreferrer">See my GitHub profile →</a>
      </p>
    </Section>
  )
}
