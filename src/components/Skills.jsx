import { motion, useReducedMotion } from 'framer-motion'
import { skills } from './data/portfolio.js'

export default function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-heading">
      <style>{`.skill-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.skill{min-width:0;min-height:175px;padding:24px;border:1px solid var(--line);border-radius:8px;background:linear-gradient(140deg,#ffffff08,#a990ff04);transform-style:preserve-3d;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease,background .25s ease}
.skill:hover{border-color:#a990ff55;background:linear-gradient(140deg,#a990ff10,#6f8dff04);box-shadow:0 18px 40px #0004}
.skill:focus-visible{outline:2px solid #b6a2ff;outline-offset:3px;border-color:#a990ff80;box-shadow:0 0 22px #a990ff22}
.skill-no{display:inline-block;color:#a990ff;font:10px 'DM Mono';letter-spacing:1px}
.skill h3{margin:17px 0 8px;color:#f0edf8;font:500 18px 'Space Grotesk';transition:color .25s ease,text-shadow .25s ease}
.skill:hover h3{color:#d4c6ff;text-shadow:0 0 15px #a990ff66}
.skill p{margin:0;color:#a6a2b2;font-size:12px;line-height:1.8}
@media(max-width:900px){.skill-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.skill-grid{grid-template-columns:1fr}}`}</style>
      <p className="eyebrow">MY TOOLKIT</p>
      <h2 id="skills-heading">Skills in <em>orbit.</em></h2>
      <div className="skill-grid">
        {Object.entries(skills).map(([category, list], index) => (
          <motion.article
            className="skill"
            key={category}
            tabIndex={0}
            whileHover={reduceMotion ? {} : { y: -5, scale: 1.015 }}
            whileFocus={reduceMotion ? {} : { y: -3 }}
          >
            <span className="skill-no" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3>{category}</h3>
            <p>{list}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
