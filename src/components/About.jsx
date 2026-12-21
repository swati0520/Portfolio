import resumePdf from '../pdf/resume.pdf'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <style>{`.section{width:min(100%,1184px);margin:0 auto;padding:125px 32px;scroll-margin-top:90px}
.section h2{font-size:clamp(40px,5vw,64px);letter-spacing:-.045em;margin:15px 0 42px}
.about{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);align-items:start;gap:clamp(42px,7vw,92px)}
.about .section-head{position:relative;padding-top:8px}
.about .section-head:before{position:absolute;top:-28px;left:0;width:58px;height:1px;background:linear-gradient(90deg,#b6a2ff,#72a9ff00);content:''}
.about .section-head h2{max-width:500px;line-height:1.08}
.about-copy{max-width:590px;padding-top:8px}
.about-copy>p{margin:0 0 16px;color:#b2afc0;font-size:15px;line-height:1.9}
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:30px 0 27px}
.stats>div{min-width:0;padding:17px 15px;border:1px solid #ffffff12;border-radius:8px;background:linear-gradient(145deg,#ffffff08,#a990ff04);transition:transform .25s ease,border-color .25s ease,background .25s ease}
.stats>div:hover{transform:translateY(-3px);border-color:#a990ff55;background:linear-gradient(145deg,#a990ff12,#6f8dff05)}
.stats b{display:block;font:600 clamp(26px,3vw,34px)/1 'Space Grotesk';letter-spacing:-1.4px}
.stats b span{color:var(--purple)}
.stats small{display:block;margin-top:9px;color:#9c98aa;font-size:10px;line-height:1.45;letter-spacing:.2px}
.resume-link{display:inline-flex;align-items:center;gap:8px;padding:11px 15px;border:1px solid #a990ff5c;border-radius:5px;background:#a990ff08;color:#d8cdff;font-size:12px;transition:transform .25s ease,border-color .25s ease,background .25s ease,box-shadow .25s ease}
.resume-link:hover{transform:translateY(-2px);border-color:#b6a2ff;background:#a990ff14;box-shadow:0 8px 24px #9b7cff20}
.resume-link:focus-visible{outline:2px solid #a990ff;outline-offset:4px}
@media(max-width:760px){
.section{padding:85px 24px;scroll-margin-top:78px}
.about{grid-template-columns:1fr;align-items:start;gap:18px}
.about .section-head h2{margin-bottom:22px}
.about-copy{max-width:none;padding-top:0}
.about-copy>p{font-size:14px}
.stats{gap:9px;margin:24px 0}
.stats>div{padding:15px 11px}
}
@media(max-width:480px){
.section{padding-right:20px;padding-left:20px}
.stats{gap:7px}
.stats>div{padding:13px 9px}
.stats b{font-size:25px}
.stats small{font-size:9px}
}`}</style>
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
