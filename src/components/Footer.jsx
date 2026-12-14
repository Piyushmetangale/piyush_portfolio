import SocialLinks from './SocialLinks.jsx'
import { profile } from '../data/portfolio.js'
import '../styles/Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.displayName}. All rights reserved.</p>
        <SocialLinks />
      </div>
    </footer>
  )
}
