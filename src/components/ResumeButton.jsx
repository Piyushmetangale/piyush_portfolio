import useResume from '../hooks/useResume.js'
import { profile } from '../data/portfolio.js'

export default function ResumeButton() {
  const available = useResume()

  if (!available) {
    return <span className="btn btn-disabled">Resume coming soon</span>
  }
  return (
    <a className="btn btn-outline" href={profile.resume} download="Piyush_Metangale_Resume.pdf">
      Download Resume
    </a>
  )
}
