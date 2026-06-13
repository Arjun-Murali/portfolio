import Reveal from './Reveal'
import { experience } from '../data/resume'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal><span className="section-tag">02 — Experience</span></Reveal>
        <Reveal><h2 className="section-title">Where I&apos;ve <span className="gradient-text">built things</span></h2></Reveal>

        <div className="timeline">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1} className="tl-item">
              <div className="tl-head">
                <span className="tl-company">{job.company}</span>
                <span className="tl-period">{job.period} · {job.location}</span>
              </div>
              <div className="tl-role">{job.role}</div>
              <ul className="tl-points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
