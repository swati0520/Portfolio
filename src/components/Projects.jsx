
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

import './Projects.css'

function renderProjectPreview(index) {
  const isMail = index === 0

  return (
    <div
      className={`preview preview-${index}`}
      role="img"
      aria-label={`${
        isMail
          ? 'AI Mail email dashboard'
          : 'Satya Solar Systems solar energy website'
      } UI concept illustration`}
    >
      <span className="preview-label">
        UI CONCEPT · {String(index + 1).padStart(2, '0')}
      </span>

      <div className="preview-ui">
        <b>{isMail ? 'AI Mail Inbox' : 'Satya Solar Systems'}</b>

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
            <aside className="solar-sidebar">
              <strong>SS</strong>
              <i />
              <i />
              <i />
            </aside>
            <div className="solar-workspace">
              <div className="solar-heading">
                <div>
                  <small>WORKSPACE</small>
                  <strong>Solar operations</strong>
                </div>
                <span />
              </div>
              <div className="solar-panels">
                <div className="solar-panel solar-panel-main">
                  <small>PROJECT OVERVIEW</small>
                  <div className="solar-array"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                  <span>Solar site</span>
                </div>
                <div className="solar-panel solar-panel-list">
                  <small>PROJECTS</small>
                  <span><i />Site planning</span>
                  <span><i />Installation</span>
                  <span><i />Service work</span>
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
                  <p className="project-features">
                    <b>KEY FEATURES</b> {project.features}
                  </p>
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
