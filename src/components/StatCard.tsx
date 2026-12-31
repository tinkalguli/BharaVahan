import { motion, useMotionTemplate, useSpring } from 'framer-motion'
import { useRef, type PointerEvent } from 'react'

type StatCardProps = {
  value: string
  label: string
  index: number
}

const TILT_X = 18
const TILT_Y = 22

export function StatCard({ value, label, index }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rotateX = useSpring(0, { stiffness: 220, damping: 20 })
  const rotateY = useSpring(0, { stiffness: 220, damping: 20 })
  const lift = useSpring(0, { stiffness: 260, damping: 24 })
  const glareX = useSpring(50, { stiffness: 180, damping: 22 })
  const glareY = useSpring(50, { stiffness: 180, damping: 22 })

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(167 139 250 / 0.42), transparent 58%)`

  function onEnter(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rotateX.set((py - 0.5) * -TILT_X)
    rotateY.set((px - 0.5) * TILT_Y)
    lift.set(14)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  function onLeave(e: PointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    rotateX.set(0)
    rotateY.set(0)
    lift.set(0)
    glareX.set(50)
    glareY.set(50)
  }

  return (
    <motion.div
      ref={ref}
      className="stat-card-shell cursor-pointer select-none perspective-[1000px]"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
    >
      <motion.div
        className="stat-card-tilt relative overflow-hidden rounded-2xl p-[1px]"
        style={{
          rotateX,
          rotateY,
          z: lift,
          transformPerspective: 1000,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="stat-card-border absolute inset-0 rounded-2xl" aria-hidden />
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-90"
          style={{ background: glareBackground }}
          aria-hidden
        />
        <div className="relative rounded-[calc(1rem-1px)] bg-midnight-elevated/90 px-4 py-5 text-center shadow-[0_20px_40px_-24px_rgb(91_33_182/0.45)] backdrop-blur-xl md:px-5 md:py-6">
          <div className="font-display text-2xl font-bold tracking-tight text-accent md:text-[1.65rem]">
            {value}
          </div>
          <div className="mt-1.5 text-xs text-muted md:text-sm">{label}</div>
        </div>
      </motion.div>
    </motion.div>
  )
}