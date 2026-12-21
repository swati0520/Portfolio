import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolioEmail } from './data/portfolio.js'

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
      <style>{`.contact{padding-bottom:100px}
.contact-layout{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.8fr);gap:clamp(40px,8vw,90px)}
.contact form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.contact label{min-width:0;color:#aaa5b8;font:10px 'DM Mono';text-transform:uppercase}
.contact label:nth-child(3),.contact label:nth-child(4){grid-column:1/-1}
.contact input,.contact textarea{display:block;width:100%;padding:12px 0;outline:none;border:0;border-bottom:1px solid #454251;background:transparent;color:white;transition:border-color .25s,box-shadow .25s}
.contact textarea{min-height:120px;resize:vertical;line-height:1.6}
.contact input:focus,.contact textarea:focus{border-color:var(--purple);box-shadow:0 5px 16px -12px var(--purple)}
.contact form button{justify-self:start}
.contact-side{color:#aaa8b7;font-size:14px;line-height:1.8}
.contact-side .text-link{display:inline-flex;margin:8px 0 25px;overflow-wrap:anywhere}
.assistant-button{display:block;padding:13px;border:1px solid var(--line);border-radius:4px;background:#ffffff08;font-size:11px;cursor:pointer;transition:transform .2s,box-shadow .2s,background .2s}
.assistant-button:hover{transform:translateY(-3px);box-shadow:0 8px 24px #a990ff24}
.assistant-button:active{transform:translateY(0) scale(.98)}
.chat-box{margin-top:14px;padding:16px;border:1px solid var(--line);border-radius:6px;background:#10101bbd;font-size:12px}
.chat-box p{line-height:1.7}
.chat-box button{padding:7px 10px;border:1px solid #ffffff24;border-radius:4px;background:transparent;cursor:pointer}
@media(max-width:760px){.contact-layout{grid-template-columns:1fr;gap:28px}}
@media(max-width:480px){
.contact form{grid-template-columns:1fr}
.contact label:nth-child(n){grid-column:1}
.contact{padding-bottom:80px}
}`}</style>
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
