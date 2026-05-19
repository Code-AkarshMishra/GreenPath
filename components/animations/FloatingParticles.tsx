'use client'

import { motion } from 'framer-motion'

const particles = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: `${(index * 29 + 7) % 100}%`,
  top: `${(index * 17 + 11) % 100}%`,
  delay: index * 0.28,
  duration: 8 + (index % 5),
  scale: 0.65 + (index % 4) * 0.18,
}))

export function FloatingParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="particle"
          style={{ left: particle.left, top: particle.top }}
          animate={{ y: [0, -26, 0], x: [0, 12, 0], opacity: [0.24, 0.85, 0.24], scale: particle.scale }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  )
}
