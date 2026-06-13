import { lazy, Suspense } from 'react'
import Reveal from './Reveal'
import { skillGroups } from '../data/resume'

const SkillSphere = lazy(() => import('./three/SkillSphere'))

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal><span className="section-tag">03 — Skills</span></Reveal>
        <Reveal><h2 className="section-title">My <span className="gradient-text">toolkit</span></h2></Reveal>

        <div className="skills-grid">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06} className="glass skill-card">
              <h3><span className="num">0{i + 1}</span> {g.title}</h3>
              <div className="chips">
                {g.items.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="skills-canvas-wrap">
          <Suspense fallback={null}>
            <SkillSphere />
          </Suspense>
        </Reveal>
      </div>
    </section>
  )
}
