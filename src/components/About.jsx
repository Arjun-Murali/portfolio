import Reveal from './Reveal'
import { stats, education } from '../data/resume'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal><span className="section-tag">01 — About</span></Reveal>
        <div className="about-grid">
          <div>
            <Reveal>
              <p className="about-lead">
                Software engineer with <span className="hl">2.5+ years of fullstack experience</span>,
                focused on building scalable, well-engineered systems. I&apos;m drawn to{' '}
                <span className="hl">distributed systems, system design</span>, and modern
                cloud-native development — and I love turning complex problems into clean,
                reliable software.
              </p>
            </Reveal>

            <div className="stats">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="glass stat">
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '1.2rem' }}>
                Education
              </h3>
            </Reveal>
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.1} className="glass edu-card">
                <div className="edu-school">{e.school}</div>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-meta">
                  <span>{e.period}</span>
                  <span>{e.location}</span>
                </div>
                <div className="edu-detail">{e.detail}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
