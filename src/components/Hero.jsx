import ResumeButton from './ResumeButton.jsx'
import { profile } from '../data/portfolio.js'
import '../styles/Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div>
          <p className="hero-hello">Hello, I am</p>
          <h1>{profile.displayName}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-text">
            Information Technology engineering student from Nagpur who enjoys solving problems and building
            user-friendly web applications.
          </p>
          <div className="buttons">
            <a className="btn" href="#projects">View Projects</a>
            <a className="btn btn-outline" href="#contact">Contact Me</a>
            <ResumeButton />
          </div>
        </div>
        <div className="avatar">
          {profile.photo ? <img src={profile.photo} alt={profile.displayName} /> : <span aria-hidden="true">PM</span>}
        </div>
      </div>
    </section>
  )
}
