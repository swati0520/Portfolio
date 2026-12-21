import './Experience.css'

export default function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-heading">
      <p className="eyebrow">THE JOURNEY SO FAR</p>
      <h2 id="experience-heading">Experience<span className="accent">.</span></h2>
      <div className="timeline">
        <article className="experience-card">
          <span className="time"><time dateTime="2025-04">APR 2025</time> — <time dateTime="2026-09">SEP 2026</time></span>
          <div className="experience-detail">
            <h3>MERN Stack Developer</h3>
            <p className="company">Gahmar Admark Solutions</p>
            <p>Developed enterprise HRMS and payroll modules with Node.js, NestJS, and React. Built attendance and employee systems, RBAC, multi-tenant architecture, onboarding, location tracking, and reporting dashboards. Improved API response time by approximately 70%, reducing it from 800ms to 250ms through backend optimization.</p>
          </div>
        </article>
        <article className="experience-card">
          <span className="time"><time dateTime="2024-08">AUG 2024</time> — <time dateTime="2025-02">FEB 2025</time></span>
          <div className="experience-detail">
            <h3>MERN Stack Developer Intern</h3>
            <p className="company">Hanumant Technology</p>
            <p>Built applications, REST APIs, and authentication with React, Next.js, Node.js, Express, MongoDB, and MySQL; developed Socket.IO chat and an AI-powered Gmail-integrated email application.</p>
          </div>
        </article>
      </div>
      <div className="education">
        <p className="eyebrow">EDUCATION</p>
        <p><b>MCA</b> · Galgotias University (2026–Ongoing)</p>
        <p><b>PGDWD</b> · Government Polytechnic, Ghaziabad (2022–2023)</p>
      </div>
    </section>
  )
}
