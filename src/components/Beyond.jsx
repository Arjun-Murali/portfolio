import Reveal from './Reveal'
import { interests } from '../data/resume'

export default function Beyond() {
  const marqueeItems = [...interests.sports, ...interests.sports]

  return (
    <section id="beyond" className="section">
      <div className="container">
        <Reveal><span className="section-tag">05 — Beyond Code</span></Reveal>
        <Reveal><h2 className="section-title">Life <span className="gradient-text">off the keyboard</span></h2></Reveal>

        <div className="beyond-grid">
          <Reveal className="glass beyond-card">
            <div className="ico">🎭</div>
            <h3>College &amp; Culture</h3>
            <ul style={{ display: 'grid', gap: '0.7rem', color: 'var(--text-dim)', fontSize: '0.92rem' }}>
              {interests.college.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="glass beyond-card">
            <div className="ico">🌐</div>
            <h3>Languages</h3>
            <div className="chips">
              {interests.languages.map((l) => (
                <span key={l} className="chip">{l}</span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="glass beyond-card">
            <div className="ico">♟️</div>
            <h3>Plays</h3>
            <div className="chips">
              {interests.sports.map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="marquee" style={{ marginTop: '3rem' }} aria-hidden>
        <div className="marquee-track">
          {marqueeItems.map((m, i) => (
            <span key={i}>{m} ✦</span>
          ))}
        </div>
      </div>
    </section>
  )
}
