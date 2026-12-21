
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  motion,
} from 'framer-motion'

import {
  featuredProjects,
  liveProjects,
  otherProjects,
} from './data/portfolio.js'


function renderProjectPreview(index) {
  const isMail = index === 0

  return (
    <div
      className={`preview preview-${index}`}
      role="img"
      aria-label={`${
        isMail
          ? 'AI Mail email dashboard'
          : 'Zamboree local discovery and shopping platform'
      } UI concept illustration`}
    >
      <style>{`.projects-section .project-group{margin-top:42px}
.projects-section .group-label{margin:0 0 16px;color:#b6a2ff}
.project-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:24px;perspective:1200px}
.project{position:relative;display:flex;flex-direction:column;min-width:0;padding:14px;overflow:hidden;border:1px solid #ffffff17;border-radius:10px;background:linear-gradient(145deg,#151426,#0e0e18);transform-style:preserve-3d;transition:box-shadow .35s,border-color .3s,transform .45s cubic-bezier(.2,.75,.25,1)}
.project:before{position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(340px circle at var(--light-x,50%) var(--light-y,50%),#ad96ff22,transparent 65%);content:'';opacity:.8}
.project:hover{border-color:#9d83ff88;box-shadow:0 25px 55px #03030c99,0 0 28px #795be533}
.preview{position:relative;isolation:isolate;width:100%;min-width:0;min-height:300px;aspect-ratio:1.55;overflow:hidden;border:1px solid #ffffff20;border-radius:7px;background:radial-gradient(ellipse at 80% 10%,#49367a,#131426 55%,#0e0f19);transform:translateZ(16px);transition:transform .4s cubic-bezier(.2,.7,.2,1)}
.preview-0{background:radial-gradient(ellipse at 80% 15%,#443272,#15162a 55%,#0c0d17)}
.preview-1{background:radial-gradient(ellipse at 78% 12%,#16465b,#141d2d 57%,#0c0d17)}
.project:hover .preview{transform:translateZ(25px)}
.preview-label{position:absolute;top:14px;left:14px;z-index:3;padding:6px 9px;border:1px solid #ffffff20;border-radius:20px;background:#080910aa;color:#d0c8e6;font:8px 'DM Mono';letter-spacing:1px}
.preview-ui{position:absolute;inset:48px 8% 14px;z-index:2;display:flex;flex-direction:column;justify-content:center;gap:clamp(5px,1vw,9px);min-width:0;padding:clamp(11px,1.5vw,17px);border:1px solid #ffffff24;border-radius:6px;background:linear-gradient(145deg,#10121df2,#111322ed);box-shadow:0 22px 42px #0009;transform:translateZ(32px);transition:transform .4s}
.project:hover .preview-ui{transform:translateZ(40px) scale(1.015)}
.preview-ui>b{font:500 clamp(13px,1.4vw,17px)/1.25 'Space Grotesk';color:#f1eef9}
.concept-inbox,.concept-email{display:flex;align-items:center;gap:9px;min-width:0;padding:clamp(6px,.8vw,9px) 10px;border:1px solid #ffffff12;border-radius:5px;background:#ffffff04}
.concept-inbox>span{color:#b9a5ff;font-size:14px}
.concept-inbox>div,.concept-email>div{display:grid;gap:3px;min-width:0}
.concept-inbox strong,.concept-email strong{overflow:hidden;color:#e5e1ef;font-size:clamp(9px,1vw,11px);text-overflow:ellipsis;white-space:nowrap}
.concept-inbox small,.concept-email small{overflow:hidden;color:#aaa8b7;font-size:clamp(8px,.85vw,9px);text-overflow:ellipsis;white-space:nowrap}
.concept-email>i{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:#a990ff}
.concept-ai{display:grid;gap:6px;min-width:0;padding:clamp(7px,1vw,10px);border:1px solid #a990ff30;border-radius:5px;background:#a990ff0b}
.concept-ai>strong{color:#c2adff;font-size:9px;letter-spacing:.7px}
.concept-ai>span{color:#d1cedb;font-size:clamp(8px,.9vw,10px);line-height:1.4}
.concept-ai>i{height:4px;border-radius:5px;background:#ffffff20}
.concept-ai>i:last-child{width:72%}
.concept-investment{display:grid;gap:6px;min-width:0;padding:clamp(8px,1vw,12px);border:1px solid #ffffff16;border-radius:5px;background:#ffffff04}
.concept-investment small,.concept-stats small{color:#aaa8b7;font:8px 'DM Mono';letter-spacing:.35px}
.concept-investment strong{overflow-wrap:anywhere;color:#ddd3ff;font-size:clamp(11px,1.2vw,14px)}
.concept-investment span{color:#aaa8b7;font-size:9px}
.concept-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;min-width:0}
.concept-stats>div{display:grid;align-content:center;gap:6px;min-width:0;padding:clamp(7px,1vw,10px);border:1px solid #ffffff16;border-radius:5px;background:#ffffff04}
.concept-stats b{overflow-wrap:anywhere;color:#e0d9f2;font-size:clamp(9px,1vw,11px);line-height:1.35}
.concept-network{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0;padding:8px 9px;border-top:1px solid #ffffff14}
.concept-network i{width:7px;height:7px;border-radius:50%;background:#a990ff;box-shadow:0 0 8px #a990ff55}
.concept-network span{color:#aaa8b7;font:8px 'DM Mono';letter-spacing:.4px}
.concept-pms-art{display:grid;grid-template-columns:24px minmax(0,1fr);gap:clamp(8px,1.2vw,14px);align-items:stretch;min-width:0;min-height:clamp(112px,13vw,146px);padding:5px 0}
.marketplace-sidebar{display:flex;flex-direction:column;align-items:center;gap:clamp(9px,1.1vw,13px);padding:8px 3px;border:1px solid #ffffff12;border-radius:5px;background:#ffffff05}
.marketplace-sidebar strong{display:grid;width:16px;height:16px;place-items:center;border-radius:4px;background:#a990ff;color:#18202a;font:700 7px 'DM Mono'}
.marketplace-sidebar i{width:9px;height:9px;border:1px solid #c5d3d733;border-radius:3px;background:#dce8ef12}
.marketplace-sidebar i:first-of-type{border-color:#a990ff88;background:#a990ff30}
.marketplace-workspace{display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:0}
.marketplace-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;min-width:0}
.marketplace-heading>div{display:grid;gap:3px;min-width:0}
.marketplace-heading small{color:#9caebe;font:7px 'DM Mono';letter-spacing:.6px}
.marketplace-heading strong{overflow:hidden;color:#edf2f7;font:500 clamp(9px,1vw,12px)/1.25 'Space Grotesk';text-overflow:ellipsis;white-space:nowrap}
.marketplace-heading>span{width:18px;height:18px;flex:0 0 18px;border:1px solid #ffffff20;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d8ccff,#a990ff 48%,#315c78 52%,#17293b)}
.marketplace-panels{display:grid;grid-template-columns:1.1fr .9fr;gap:7px;min-width:0;flex:1}
.marketplace-panel{display:flex;flex-direction:column;gap:7px;min-width:0;padding:clamp(7px,.9vw,10px);border:1px solid #ffffff14;border-radius:5px;background:linear-gradient(145deg,#ffffff0a,#ffffff03)}
.marketplace-panel>small{color:#9caebe;font:7px 'DM Mono';letter-spacing:.6px}
.marketplace-panel>span{display:flex;align-items:center;gap:5px;overflow:hidden;color:#c8d0d9;font-size:clamp(7px,.75vw,9px);text-overflow:ellipsis;white-space:nowrap}
.marketplace-panel>span>i{width:5px;height:5px;flex:0 0 5px;border-radius:50%;background:#a990ff;box-shadow:0 0 6px #a990ff55}
.project-meta{position:relative;z-index:3;display:flex;flex:0 0 auto;flex-direction:column;align-items:flex-start;min-width:0;padding:20px 8px 9px;overflow-wrap:anywhere}
.project-meta .eyebrow{margin:0;color:#b5a2ff;font-size:9px}
.project-meta h3{margin:12px 0;font:600 clamp(19px,2vw,25px)/1.25 'Space Grotesk'}
.project-meta>p:not(.eyebrow){margin:0 0 14px;color:#aaa8b7;font-size:13px;line-height:1.75}
.project-features{padding-top:12px;border-top:1px solid #ffffff14}
.project-features b{color:#c2adff;font-size:10px;letter-spacing:.8px}
.project-feature-list{display:grid;gap:6px;margin:10px 0 0;padding-left:17px;color:#aaa8b7;font-size:12px;line-height:1.6}
.project-feature-list li{padding-left:2px}
.project-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:0;padding-top:10px}
.project-live{display:inline-flex;padding:10px 14px;border:1px solid #a990ff66;border-radius:4px;color:#d9ceff;font-size:11px;transition:background .2s,box-shadow .2s}
.project-live:hover{background:#a990ff19;box-shadow:0 0 18px #9d83ff30}
.other-project-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.other-project-card{position:relative;min-width:0;min-height:165px;padding:18px;overflow:hidden;border:1px solid #ffffff17;border-radius:7px;background:linear-gradient(145deg,#171526,#0d0e18);transition:transform .3s,border-color .3s,box-shadow .3s}
.other-project-card:hover{transform:translateY(-4px);border-color:#a990ff66;box-shadow:0 16px 35px #0005}
.other-project-card>span,.live-project-index{color:#a990ff;font:10px 'DM Mono'}
.other-project-card h3{position:relative;z-index:1;margin-top:20px;font:500 16px/1.35 'Space Grotesk';overflow-wrap:anywhere}
.other-project-art{position:absolute;right:-22px;bottom:-35px;width:95px;height:95px;border:1px solid #a990ff55;border-radius:50%;box-shadow:0 0 30px #8a6cff2b}
.art-1{border-radius:10px;transform:rotate(24deg)}
.art-2{width:125px;height:55px;border-radius:50%;transform:rotate(-35deg)}
.art-3{width:65px;height:65px;border-radius:16px;transform:rotate(45deg)}
.live-project-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.live-project-card{display:flex;align-items:center;gap:14px;min-width:0;min-height:92px;padding:16px;border:1px solid #ffffff16;border-radius:7px;background:#ffffff04;transition:border-color .25s,background .25s,transform .25s}
.live-project-card:hover{transform:translateY(-2px);border-color:#8b80c977;background:#a990ff08}
.live-project-copy{flex:1;min-width:0}
.live-project-card h3{margin:0;color:#eeeaf7;font:500 15px/1.35 'Space Grotesk';overflow-wrap:anywhere}
.live-project-card p{margin:5px 0 0;color:#9896a8;font-size:10px;overflow-wrap:anywhere}
.live-project-card a{flex:0 0 auto;margin-left:auto;padding-bottom:3px;border-bottom:1px solid #71638f;color:#c7b9f2;font-size:10px;white-space:nowrap}
.live-project-card a:hover{color:#fff}
@media(max-width:900px){.other-project-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){
.project-grid{grid-template-columns:1fr;gap:20px}
.preview{min-height:280px;aspect-ratio:1.55}
.preview-ui{inset:48px 8% 14px;padding:14px}
.live-project-grid{grid-template-columns:1fr}
}
@media(max-width:480px){
.other-project-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.live-project-card{gap:10px;padding:13px}
.live-project-card a{font-size:9px}
}`}</style>
      <span className="preview-label">
        UI CONCEPT · {String(index + 1).padStart(2, '0')}
      </span>

      <div className="preview-ui">
        <b>{isMail ? 'AI Mail Inbox' : 'Zamboree'}</b>

        {isMail ? (
          <>
            <div className="concept-inbox">
              <span aria-hidden="true">✉</span>
              <div>
                <strong>Inbox</strong>
                <small>Mail folders</small>
              </div>
            </div>

        

            <div className="concept-email">
              <i aria-hidden="true" />
              <div>
                <strong>Weekly summary</strong>
                <small>Sender · Subject</small>
              </div>
            </div>

            <div className="concept-ai">
              <strong>AI SUMMARY</strong>
              <span>Summary and important points</span>
              <i aria-hidden="true" />
              <i aria-hidden="true" />
            </div>
          </>
        ) : (
          <div className="concept-pms-art" aria-hidden="true">
            <aside className="marketplace-sidebar">
              <strong>Z</strong>
              <i />
              <i />
              <i />
            </aside>
            <div className="marketplace-workspace">
              <div className="marketplace-heading">
                <div>
                  <small>DISCOVER</small>
                  <strong>Local businesses</strong>
                </div>
                <span />
              </div>
              <div className="marketplace-panels">
                <div className="marketplace-panel">
                  <small>EXPLORE</small>
                  <span><i />Healthcare</span>
                  <span><i />Essentials</span>
                  <span><i />Fashion</span>
                </div>
                <div className="marketplace-panel">
                  <small>FOR YOU</small>
                  <span><i />Products</span>
                  <span><i />Offers</span>
                  <span><i />Updates</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const reduceMotion = useReducedMotion()

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)

  const smoothX = useSpring(tiltX, {
    stiffness: 160,
    damping: 20,
  })

  const smoothY = useSpring(tiltY, {
    stiffness: 160,
    damping: 20,
  })

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()

    tiltX.set(
      (event.clientY - bounds.top - bounds.height / 2) / 35
    )

    tiltY.set(
      (bounds.left + bounds.width / 2 - event.clientX) / 35
    )

    event.currentTarget.style.setProperty(
      '--light-x',
      `${((event.clientX - bounds.left) / bounds.width) * 100}%`
    )

    event.currentTarget.style.setProperty(
      '--light-y',
      `${((event.clientY - bounds.top) / bounds.height) * 100}%`
    )
  }

  function resetPointer(event) {
    tiltX.set(0)
    tiltY.set(0)

    event.currentTarget.style.setProperty('--light-x', '50%')
    event.currentTarget.style.setProperty('--light-y', '50%')
  }

  return (
    <section
      className="section projects-section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <p className="eyebrow">SELECTED WORK · 2024—26</p>

      <h2 id="projects-heading">
        Built to make
        <br />
        <em>a difference.</em>
      </h2>

      {/* FEATURED PROJECTS */}
      <div className="project-group">
        <p className="eyebrow group-label">
          01 / FEATURED PROJECTS
        </p>

        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              className="project"
              whileHover={reduceMotion ? {} : { y: -5 }}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetPointer}
              style={{
                transformPerspective: 900,
                rotateX: smoothX,
                rotateY: smoothY,
              }}
            >
              {renderProjectPreview(index)}

              <div className="project-meta">
                {project.tech && <p className="eyebrow">{project.tech}</p>}

                <h3>{project.title}</h3>

                {project.description && <p>{project.description}</p>}

                {project.features && (
                  Array.isArray(project.features) ? (
                    <div className="project-features">
                      <b>KEY FEATURES</b>
                      <ul className="project-feature-list">
                        {project.features.map(feature => <li key={feature}>{feature}</li>)}
                      </ul>
                    </div>
                  ) : (
                    <p className="project-features">
                      <b>KEY FEATURES</b> {project.features}
                    </p>
                  )
                )}

                <div className="project-actions">
                  {project.url && (
                    <a
                      className="project-live"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.linkLabel ?? 'Live Project'} ↗
                    </a>
                  )}

                  {project.github && (
                    <a
                      className="project-live"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub Backend ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* OTHER PROJECTS */}
      <div className="project-group">
        <p className="eyebrow group-label">
          02 / OTHER PRODUCTION PROJECTS
        </p>

        <div className="other-project-grid">
          {otherProjects.map((title, index) => (
            <article className="other-project-card" key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>

              <h3>{title}</h3>

              <div
                className={`other-project-art art-${index}`}
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>

      {/* LIVE PROJECTS */}
      <div className="project-group live-project-group">
        <p className="eyebrow group-label">
          03 / LIVE PROJECTS
        </p>

        <div className="live-project-grid">
          {liveProjects.map(([name, url], index) => (
            <article className="live-project-card" key={url}>
              <span className="live-project-index">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="live-project-copy">
                <h3>{name}</h3>
                <p>{new URL(url).hostname}</p>
              </div>

              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${name} (opens in a new tab)`}
              >
                Visit site ↗
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
