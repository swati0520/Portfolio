import resumePdf from '../pdf/resume.pdf'
import './About.css'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <div className="section-head">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2 id="about-heading">Engineering ideas<br />into <em>real impact.</em></h2>
      </div>
      <div className="about-copy">
        <p>Full Stack Developer with 1.5+ years of experience building scalable SaaS, HRMS, Payroll, and Enterprise Applications using Node.js, React.js, Next.js, and databases.</p>
        <p>Delivered 10+ production applications. Improved API response time by approximately 70%, reducing it from 800ms to 250ms through backend optimization. Implemented RBAC, multi-tenant architectures, and secure integrations.</p>
        <div className="stats" aria-label="Experience highlights">
          <div><b>10<span>+</span></b><small>Production apps</small></div>
          <div><b>70<span>%</span></b><small>800ms to 250ms API response</small></div>
          <div><b>1.5<span>+</span></b><small>Years experience</small></div>
        </div>
        <a className="resume-link" href={resumePdf} download="Swati-Sinha-Resume.pdf">Download CV <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}
