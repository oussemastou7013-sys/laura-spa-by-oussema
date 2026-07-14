'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { FloatingLeaves } from './floating-leaves'
import { WaveDivider } from './wave-divider'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src="/images/pool.jpg"
          alt="Piscine intérieure de luxe du Laura Spa avec colonnes et fenêtres cintrées"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/45 to-forest/85" />
      <FloatingLeaves count={14} />

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="flex items-center gap-3"
        >
          <span className="h-px w-10 bg-gold" />
          <span className="text-xs font-medium uppercase tracking-luxe text-gold sm:text-sm">
            Laura Spa · Hammam Sousse
          </span>
          <span className="h-px w-10 bg-gold" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 1 }}
          className="mt-8 max-w-4xl font-serif text-5xl font-medium leading-[1.05] text-ivory text-balance sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Reconnectez votre corps.
          <span className="mt-2 block italic text-sage">Apaisez votre esprit.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.9 }}
          className="mt-7 max-w-xl text-base font-light text-ivory/85 sm:text-lg"
        >
          Spa · Kinésithérapie · Yoga · Bien-être · Restaurant
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="rounded-full bg-gold px-8 py-4 text-sm font-medium text-forest shadow-xl shadow-forest/30 transition-all hover:scale-[1.03] hover:bg-ivory"
          >
            Réserver maintenant
          </a>
          <a
            href="#spa"
            className="rounded-full border border-ivory/40 px-8 py-4 text-sm font-medium text-ivory backdrop-blur-sm transition-all hover:border-ivory hover:bg-ivory/10"
          >
            Découvrir nos services
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="absolute inset-x-0 bottom-28 z-10 flex justify-center sm:bottom-32"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="flex flex-col items-center gap-2 text-ivory/70"
        >
          <span className="text-[0.65rem] uppercase tracking-luxe">Défiler</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>

      <WaveDivider className="absolute inset-x-0 bottom-0 z-10" color="var(--ivory)" />
    </section>
  )
}
