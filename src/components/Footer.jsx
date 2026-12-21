import { motion, useReducedMotion } from 'framer-motion'

export default function Footer() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.footer
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'show'}
      viewport={{ once: true }}
      variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } } }}
    >
      <style>{`footer{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:28px 7vw;border-top:1px solid var(--line);color:#898594;font-size:10px}
footer p{margin:0}
footer>div{display:flex;gap:20px}
footer a{transition:color .2s,transform .2s}
footer a:hover{transform:translateY(-2px);color:var(--purple)}
footer .brand{color:white}
@media(max-width:760px){footer{flex-wrap:wrap;padding:25px}}
@media(max-width:480px){footer p{order:3;width:100%}}`}</style>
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
