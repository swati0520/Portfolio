import { motion, useReducedMotion } from 'framer-motion'
import { skills } from './data/portfolio.js'
import './Skills.css'

export default function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-heading">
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
