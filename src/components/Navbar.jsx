import { useEffect, useState } from 'react'
import '../styles/Navbar.css'

const links = ['Home', 'About', 'Education', 'Experience', 'Skills', 'Projects', 'Certifications', 'Resume', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      for (const link of links) {
        const id = link.toLowerCase()
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      setActive(atBottom ? 'contact' : current)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="navbar">
      <nav className="container navbar-inner">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          Piyush<span>.</span>
        </a>
        <button
          className={`hamburger ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => {
            const id = link.toLowerCase()
            return (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                  {link}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
