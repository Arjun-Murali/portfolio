import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    let v = 0
    const t = setInterval(() => {
      v += Math.random() * 18 + 6
      if (v >= 100) {
        v = 100
        clearInterval(t)
        setTimeout(() => onDone?.(), 450)
      }
      setPct(Math.floor(v))
    }, 130)
    return () => clearInterval(t)
  }, [onDone])

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
    >
      <div className="loader-inner">
        <div className="loader-name">
          <span className="gradient-text">ARJUN</span> MURALI
        </div>
        <div className="loader-bar">
          <motion.span animate={{ width: `${pct}%` }} transition={{ ease: 'easeOut' }} />
        </div>
        <div className="loader-pct">{String(pct).padStart(3, '0')}%</div>
      </div>
    </motion.div>
  )
}
