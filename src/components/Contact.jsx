import Reveal from './Reveal'
import { profile } from '../data/resume'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal><span className="section-tag" style={{ justifyContent: 'center' }}>06 — Contact</span></Reveal>
        <Reveal>
          <h2 className="contact-big">
            Let&apos;s build<br /><span className="gradient-text">something great.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <a className="contact-mail magnetic" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="contact-socials">
            <a className="social-btn magnetic" href={`mailto:${profile.email}`}>✉ Email</a>
            <a className="social-btn magnetic" href={profile.linkedin} target="_blank" rel="noreferrer">in LinkedIn</a>
            <a className="social-btn magnetic" href={`tel:${profile.phone}`}>☎ {profile.phone}</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
