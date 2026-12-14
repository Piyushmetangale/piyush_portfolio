import { useState } from 'react'
import Section from './Section.jsx'
import SocialLinks from './SocialLinks.jsx'
import { profile } from '../data/portfolio.js'
import '../styles/Contact.css'

const empty = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // No backend: opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contact" title="Contact">
      <div className="contact-grid">
        <div className="card">
          <h3>Get in touch</h3>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          {profile.phone && <p><a href={`tel:+91${profile.phone}`}>+91 {profile.phone}</a></p>}
          <p className="muted">{profile.location}</p>
          <SocialLinks />
        </div>
        <form className="card" onSubmit={submit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={update} required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={update} required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={update} required />
          </label>
          <button className="btn" type="submit">Send via Email App</button>
        </form>
      </div>
    </Section>
  )
}
