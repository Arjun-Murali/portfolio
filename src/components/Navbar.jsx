import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data/resume'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
    >
      <button className="nav-logo magnetic" onClick={() => go('home')}>
        <span className="dot" /> Arjun<span style={{ color: 'var(--text-faint)' }}>.dev</span>
      </button>

      <AnimatePresence>
        {(open || window.innerWidth > 860) && (
          <motion.ul
            className="nav-links"
            initial={window.innerWidth <= 860 ? { opacity: 0, scale: 0.9 } : false}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  className={`nav-link magnetic ${active === l.id ? 'active' : ''}`}
                  onClick={() => go(l.id)}
                >
                  {active === l.id && (
                    <motion.span layoutId="nav-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                  {l.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <button className="btn btn-primary nav-cta desktop magnetic" onClick={() => go('contact')}>
        Let’s talk
      </button>

      <button className="nav-burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
        <span style={open ? { transform: 'translateY(7px) rotate(45deg)' } : {}} />
        <span style={open ? { opacity: 0 } : {}} />
        <span style={open ? { transform: 'translateY(-7px) rotate(-45deg)' } : {}} />
      </button>
    </motion.nav>
  )
}
