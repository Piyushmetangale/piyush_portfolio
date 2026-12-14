import Section from './Section.jsx'
import ResumeButton from './ResumeButton.jsx'

export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="card resume-card">
        <p className="muted">My education, experience, skills and projects in one document.</p>
        <ResumeButton />
      </div>
    </Section>
  )
}
