import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolioEmail } from './data/portfolio.js'
import './Contact.css'

export default function Contact() {
  const reduceMotion = useReducedMotion()
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  function submitForm(event) {
    event.preventDefault()
    const body = `${form.name} (${form.email})\n\n${form.message}`
    window.location.href = `mailto:${portfolioEmail}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
      <h2 id="contact-heading">Let’s make<br /><em>something matter.</em></h2>
      <div className="contact-layout">
        <form onSubmit={submitForm}>
          {Object.entries(form).map(([key, value]) => (
            <label key={key}>
              {key}
              {key === 'message' ? (
                <textarea
                  id={key}
                  name={key}
                  rows={5}
                  required
                  value={value}
                  onChange={event => setForm(current => ({ ...current, [key]: event.target.value }))}
                />
              ) : (
                <input
                  id={key}
                  name={key}
                  required={key !== 'subject'}
                  type={key === 'email' ? 'email' : 'text'}
                  autoComplete={key === 'email' ? 'email' : key === 'name' ? 'name' : undefined}
                  value={value}
                  onChange={event => setForm(current => ({ ...current, [key]: event.target.value }))}
                />
              )}
            </label>
          ))}
          <button className="button primary" type="submit">Open email draft ↗</button>
        </form>
        <div className="contact-side">
          <p>Have a role, a collaboration, or a curious problem to solve? My inbox is open.</p>
          <a className="text-link" href={`mailto:${portfolioEmail}`}>{portfolioEmail} ↗</a>
          <button
            className="assistant-button"
            type="button"
            onClick={() => setAssistantOpen(open => !open)}
            aria-expanded={assistantOpen}
          >
            View assistant UI preview
          </button>
          {assistantOpen && (
            <motion.div
              className="chat-box"
              aria-label="Portfolio assistant information"
              initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.25 }}
            >
              <b>Portfolio assistant · UI preview</b>
              <p>This preview is not connected to an AI assistant. Explore the sections above or email Swati for specific questions.</p>
              <button type="button" onClick={() => setAssistantOpen(false)}>Close</button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
