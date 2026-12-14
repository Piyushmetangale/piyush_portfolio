import { profile } from '../data/portfolio.js'

export default function SocialLinks() {
  return (
    <ul className="social">
      <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
      <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
      <li><a href={`mailto:${profile.email}`}>Email</a></li>
    </ul>
  )
}
