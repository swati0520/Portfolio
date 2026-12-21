import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { navigation } from './data/portfolio.js'

export default function Navbar() {
  const reduceMotion = useReducedMotion()
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sectionIds = ['home', ...navigation.map(label => label.toLowerCase())]
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      }),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sectionIds.forEach(id => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    const updateScrolled = () => setScrolled(window.scrollY > 20)
    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateScrolled)
    }
  }, [])

  return (
    <motion.header
      className={scrolled ? 'nav scrolled' : 'nav'}
      initial={reduceMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55 }}
    >
      <style>{`.nav{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;height:78px;padding:0 7vw;border-bottom:1px solid var(--line);background:rgba(8,8,16,.82);backdrop-filter:blur(18px);transition:background .25s,box-shadow .25s}
.nav.scrolled{background:rgba(8,8,16,.94);box-shadow:0 8px 30px #0005}
.brand{display:inline-flex;flex:0 0 auto;align-items:baseline;gap:5px;white-space:nowrap;font:600 20px 'Space Grotesk',sans-serif;letter-spacing:-.8px;transition:filter .3s ease,text-shadow .3s ease}
.brand-name{color:#f0eef8}
.brand-domain{background:linear-gradient(105deg,#b79cff 10%,#8f7bff 45%,#62a9ff 90%);background-size:180% 100%;background-clip:text;-webkit-background-clip:text;color:transparent;transition:background-position .45s ease,filter .3s ease,text-shadow .3s ease}
.brand:hover{filter:brightness(1.18);text-shadow:0 0 18px #9b7cff77}
.brand:hover .brand-domain{background-position:100% 50%;filter:brightness(1.2);text-shadow:0 0 14px #9b7cff66}
.nav nav{display:flex;align-items:center;justify-content:center;gap:clamp(18px,2.6vw,34px);min-width:0}
.nav nav a,.nav-cta{font-size:12px;color:#c4c1d0}
.nav nav a{position:relative;padding:12px 0;transition:color .25s ease,text-shadow .25s ease}
.nav nav a:after{position:absolute;right:0;bottom:4px;left:0;height:1px;background:var(--purple);box-shadow:0 0 9px #a990ff99;content:'';transform:scaleX(0);transform-origin:left;transition:transform .24s}
.nav nav a:hover,.nav nav a.active{color:#eee8ff;text-shadow:0 0 14px #a990ff55}
.nav nav a:hover:after,.nav nav a.active:after{transform:scaleX(1)}
.nav nav a.active:after{height:2px;box-shadow:0 0 10px #a990ff99}
.nav-cta{flex:0 0 auto;padding:10px 15px;border:1px solid var(--line);border-radius:22px;white-space:nowrap;transition:color .25s ease,border-color .25s ease,background .25s ease,box-shadow .25s ease,transform .25s ease}
.nav-cta:hover{transform:translateY(-1px) scale(1.025);border-color:#a990ff9c;background:#a990ff0d;box-shadow:0 0 18px #a990ff2e;color:#eee8ff}
.menu-toggle{display:none;flex:0 0 auto;min-width:44px;min-height:44px;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:8px;background:none;font-size:20px;transition:color .2s ease,background .2s ease,border-color .2s ease}
.menu-toggle:hover{border-color:#a990ff44;background:#a990ff12;color:#d8ccff}
.nav a:focus-visible,.menu-toggle:focus-visible{outline:2px solid #a990ff;outline-offset:5px;border-radius:3px}
@media(max-width:900px){
.nav{padding-right:5vw;padding-left:5vw}
.nav nav{gap:clamp(14px,2vw,22px)}
.nav nav a,.nav-cta{font-size:11px}
}
@media(max-width:860px){
.nav{height:72px;gap:10px;padding:0 18px}
.nav nav{position:absolute;top:71px;right:0;left:0;display:none;align-items:stretch;justify-content:flex-start;gap:7px;max-height:calc(100dvh - 72px);overflow-y:auto;overscroll-behavior:contain;padding:18px;background:#0d0c17;border-bottom:1px solid var(--line)}
.nav nav.open{display:flex;flex-direction:column}
.nav nav a{display:flex;align-items:center;min-height:46px;padding:10px 12px;border-radius:5px}
.nav nav a:after{right:auto;bottom:5px;left:12px;width:32px}
.nav nav a:hover,.nav nav a.active{background:#a990ff0a}
.menu-toggle{display:grid;order:2}
.nav-cta{order:1;margin-left:auto}
.brand{order:0;margin-right:auto;font-size:19px}
}
@media(max-width:480px){
.nav{gap:7px;padding:0 14px}
.nav-cta{padding:9px 11px;font-size:10px}
.brand{font-size:18px}
.menu-toggle{min-width:42px;min-height:42px}
}`}</style>
      <a className="brand" href="#home" aria-label="Swati.dev home">
        <span className="brand-name">Swati</span><span className="brand-domain">.dev</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen(open => !open)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <nav id="primary-navigation" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
        {navigation.map((label, index) => {
          const sectionId = label.toLowerCase()
          const isActive = activeSection === sectionId
          return (
            <motion.a
              key={label}
              className={isActive ? 'active' : ''}
              href={`#${sectionId}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.07 * index }}
            >
              {label}
            </motion.a>
          )
        })}
      </nav>
      <a className="nav-cta" href="#contact">Let’s talk ↗</a>
    </motion.header>
  )
}
