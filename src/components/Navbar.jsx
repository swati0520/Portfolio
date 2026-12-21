import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { navigation } from './data/portfolio.js'
import './Navbar.css'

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
