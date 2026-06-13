import { motion } from 'framer-motion'
import HeroScene from './three/HeroScene'
import { profile } from '../data/resume'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
}
const up = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      <HeroScene />
      <div className="container hero-inner">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div className="hero-eyebrow" variants={up}>
            <span className="ping" /> Available for opportunities · {profile.location}
          </motion.div>

          <h1 className="hero-title">
            <motion.span className="line" variants={up}>
              <span className="gradient-text">Arjun</span>
            </motion.span>
            <motion.span className="line" variants={up}>
              Murali
            </motion.span>
          </h1>

          <motion.p className="hero-sub" variants={up}>
            <b>Software Engineer</b> @ Barclays. I design and ship{' '}
            <b>scalable fullstack systems</b> with Java, Spring Boot &amp; React —
            from REST APIs to cloud-native deployments.
          </motion.p>

          <motion.div className="hero-actions" variants={up}>
            <button className="btn btn-primary magnetic" onClick={() => go('projects')}>
              View my work →
            </button>
            <button className="btn btn-ghost magnetic" onClick={() => go('contact')}>
              Get in touch
            </button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span className="mouse" />
        scroll
      </motion.div>
    </section>
  )
}
