import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const planetTiltX = useMotionValue(0)
  const planetTiltY = useMotionValue(0)
  const smoothPlanetX = useSpring(planetTiltX, { stiffness: 90, damping: 22 })
  const smoothPlanetY = useSpring(planetTiltY, { stiffness: 90, damping: 22 })

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    planetTiltX.set(-y * 8)
    planetTiltY.set(x * 10)
  }

  return (
    <motion.section
      className="hero"
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => { planetTiltX.set(0); planetTiltY.set(0) }}
      initial={reduceMotion ? false : 'hidden'}
      animate={reduceMotion ? false : 'show'}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
    >
      <motion.div
        className="stars"
        aria-hidden="true"
        animate={reduceMotion ? {} : { opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <div className="orbit orbit-one" aria-hidden="true" />
      <div className="orbit orbit-two" aria-hidden="true" />
      <motion.div
        className="planet"
        aria-hidden="true"
        style={{ rotateX: smoothPlanetX, rotateY: smoothPlanetY, transformPerspective: 900 }}
        animate={reduceMotion ? {} : { rotate: 360, y: [0, -10, 0] }}
        transition={{ rotate: { duration: 100, repeat: Infinity, ease: 'linear' }, y: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }}
      />
      <motion.div
        className="hero-copy"
        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
      >
        <p className="eyebrow">FULL STACK DEVELOPER | FRONTEND &amp; BACKEND DEVELOPMENT · INDIA</p>
        <h1>Building digital<br />experiences <em>with<br />code &amp; AI.</em></h1>
        <p className="intro">I’m Swati Sinha, a full stack developer building scalable web applications, enterprise platforms, SaaS solutions, and thoughtful AI-powered features.</p>
        <div className="actions">
          <a className="button primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#contact">Contact me ↗</a>
        </div>
      </motion.div>
      <div className="hero-note"><span className="live-dot" aria-hidden="true" /> Available for opportunities <span className="note-line" aria-hidden="true" /> Scroll to explore ↓</div>
      <div className="hero-index" aria-hidden="true">01 / 06</div>
    </motion.section>
  )
}
