
export default function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-heading">
      <style>{`.timeline{display:grid;gap:14px}
.experience-card{position:relative;display:grid;grid-template-columns:minmax(155px,205px) minmax(0,1fr);align-items:start;gap:clamp(20px,4vw,48px);min-width:0;padding:24px 22px;border:1px solid #ffffff12;border-radius:9px;background:linear-gradient(115deg,#ffffff07,#ffffff02);transition:transform .25s ease,border-color .25s ease,background .25s ease,box-shadow .25s ease}
.experience-card:hover{transform:translateX(4px);border-color:#a990ff48;background:linear-gradient(115deg,#a990ff0b,#ffffff03);box-shadow:0 14px 30px #0003}
.time{position:relative;display:block;padding:4px 0 0 15px;color:#bbaaff;font:9px/1.6 'DM Mono';letter-spacing:.45px}
.time:before{position:absolute;top:9px;left:0;width:6px;height:6px;border-radius:50%;background:#a990ff;box-shadow:0 0 11px #a990ff8c;content:''}
.experience-detail{min-width:0}
.experience-detail h3{margin:0;font:600 20px/1.25 'Space Grotesk';letter-spacing:-.35px}
.company{margin:7px 0 13px;color:#c6b9ed;font-size:12px;line-height:1.5}
.experience-detail>p:last-child{margin:0;color:#aaa8b7;font-size:13px;line-height:1.85}
.education{display:grid;grid-template-columns:1fr 1fr;gap:8px 24px;margin-top:24px;padding:22px 24px;border:1px solid #ffffff14;border-radius:9px;background:linear-gradient(135deg,#a990ff0a,#6daaff05);color:#aaa8b7;font-size:13px}
.education .eyebrow{grid-column:1/-1;margin:0 0 3px;color:#b6a2ff}
.education p:not(.eyebrow){display:block;margin:0;line-height:1.7}
.education b{margin-right:4px;color:#eee9fa}
@media(max-width:1050px){.experience-card{grid-template-columns:minmax(130px,165px) minmax(0,1fr);gap:22px;padding:21px 18px}}
@media(max-width:760px){
.experience-card{grid-template-columns:1fr;gap:12px;padding:19px 17px}
.time{padding-top:0}
.experience-detail h3{font-size:19px}
.education{grid-template-columns:1fr;gap:10px;padding:19px}
.education .eyebrow{grid-column:auto}
}
@media(max-width:480px){.education p:not(.eyebrow){display:block}}`}</style>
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
