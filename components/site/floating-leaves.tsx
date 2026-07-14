'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

function LeafShape({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden="true">
      <path d="M12 2C7 4 3 8 3 14c0 4 3 8 9 8 0-6 2-9 6-12-3 .5-6 2-8 4 .5-3 1.5-6 2-8Z" />
    </svg>
  )
}

export function FloatingLeaves({ count = 12 }: { count?: number }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 22,
        duration: 14 + Math.random() * 16,
        delay: Math.random() * -30,
        drift: (Math.random() - 0.5) * 120,
        opacity: 0.08 + Math.random() * 0.16,
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {leaves.map((leaf) => (
        <motion.span
          key={leaf.id}
          className="absolute top-[-10%] text-sage"
          style={{ left: `${leaf.left}%`, opacity: leaf.opacity }}
          initial={{ y: '-10%', rotate: 0 }}
          animate={{
            y: '115vh',
            x: [0, leaf.drift, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'linear',
          }}
        >
          <LeafShape className="h-auto" style={{ width: leaf.size }} />
        </motion.span>
      ))}
    </div>
  )
}
