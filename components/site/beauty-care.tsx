'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Gem, Hand, Scissors } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const groups = [
  {
    icon: Gem,
    title: 'Soins du Visage',
    items: ['Soin Visage Essentiel', 'Soin Visage Spécifique', 'Hydrafacial', 'Hydrafacial + LED'],
  },
  {
    icon: Hand,
    title: 'Soins du Corps',
    items: ['Manucure', 'Pédicure', 'Pédicure Thérapeutique'],
  },
  {
    icon: Scissors,
    title: 'Épilation',
    items: [
      'Aisselles',
      'Demi-bras',
      'Maillot',
      'Visage complet',
      'Demi-jambes',
      'Jambes complètes',
      'Dos',
      'Torse',
    ],
  },
]

export function BeautyCare() {
  return (
    <section className="relative overflow-hidden bg-beige/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="Beauté & Esthétique"
            title="La technologie au service de votre éclat"
            description="Nos cabines esthétiques sont équipées des dernières technologies de soin de la peau, dont l'Hydrafacial, pour des résultats visibles et un teint sublimé."
          />
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-3xl rounded-tl-[5rem]">
              <Image
                src="/images/hydrafacial-machine.jpg"
                alt="Appareil de soin du visage Hydrafacial professionnel du Laura Spa"
                width={900}
                height={700}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="group rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl hover:shadow-forest/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
                <g.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-2xl text-forest">{g.title}</h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-1">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
