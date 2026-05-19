'use client'

import { motion } from 'framer-motion'

export function AnimatedGradient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 aurora-bg" />
      <div className="absolute inset-0 eco-grid opacity-70" />
      <motion.div
        className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-primary-glow/15 blur-3xl sm:h-96 sm:w-96"
        animate={{ scale: [1, 1.16, 1], opacity: [0.35, 0.58, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-secondary-glow/12 blur-3xl sm:h-[34rem] sm:w-[34rem]"
        animate={{ scale: [1.05, 0.9, 1.05], opacity: [0.45, 0.28, 0.45] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
