import { profile } from '../data/resume'

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name} · Built with React, Three.js &amp; Framer Motion</p>
        <button className="to-top magnetic" onClick={toTop}>Back to top ↑</button>
      </div>
    </footer>
  )
}
