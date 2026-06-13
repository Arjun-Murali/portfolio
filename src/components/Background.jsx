import { motion, useScroll, useTransform } from 'framer-motion'

export default function Background() {
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -160])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 220])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -120])

  return (
    <div className="bg-fx" aria-hidden>
      <div className="bg-grid" />
      <motion.div className="blob v" style={{ y: y1 }} />
      <motion.div className="blob c" style={{ y: y2 }} />
      <motion.div className="blob p" style={{ y: y3 }} />
      <div className="bg-noise" />
    </div>
  )
}
