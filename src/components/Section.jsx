import useReveal from '../hooks/useReveal.js'
import '../styles/Section.css'

export default function Section({ id, title, children }) {
  const [ref, visible] = useReveal()
  return (
    <section id={id} className="section">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <h2 className="section-title">{title}</h2>
        {children}
      </div>
    </section>
  )
}
