import { motion, useReducedMotion } from 'framer-motion'
import './Footer.css'

export default function Footer() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.footer
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'show'}
      viewport={{ once: true }}
      variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } } }}
    >
      <a className="brand" href="#home" aria-label="Swati.dev home">
        <span className="brand-name">Swati</span><span className="brand-domain">.dev</span>
      </a>
      <p>Designed &amp; built by Swati Sinha · © 2026</p>
      <div>
        <a href="https://github.com/swati0520" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/swati-sinha-112901290" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </motion.footer>
  )
}
