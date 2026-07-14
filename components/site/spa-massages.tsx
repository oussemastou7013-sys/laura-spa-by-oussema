'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Sparkles, Crown, Footprints, Hand } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const rituals = [
  {
    icon: Crown,
    title: 'Rituel Hammam Oriental',
    items: [
      'Hanumam Scrub Green Soap',
      'Hammam Scrub Masque Corps Entier',
      'Massage Corps Entier',
      'Royal Package',
    ],
    featured: true,
  },
  {
    icon: Sparkles,
    title: 'Massages Signature',
    items: [
      'Massage Relaxant Corps Entier',
      'Massage Anti-Stress',
      'Massage Oriental',
      'Massage Sportif',
      'Massage Californien',
      'Massage Indien',
      'Massage du Dos',
    ],
  },
  {
    icon: Footprints,
    title: 'Soins Ciblés',
    items: [
      'Soin des Pieds',
      'Massage Plantaire',
      'Massage aux Pierres Chaudes',
      'Réflexologie',
      'Pressopuncture',
      'Drainage Lymphatique',
    ],
  },
  {
    icon: Hand,
    title: 'Expériences Exclusives',
    items: ['Massage Mondara (4 mains)', 'Massage VIP · 1h30'],
  },
]

export function SpaMassages() {
  return (
    <section id="spa" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Spa & Massages"
          title="L'art du toucher, élevé au rang d'expérience"
          description="Des rituels ancestraux du hammam oriental aux massages signature, chaque soin est une invitation au lâcher-prise, dispensé par nos praticiens experts."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {/* Featured ritual with image */}
          <Reveal className="lg:col-span-5">
            <div className="group relative h-full overflow-hidden rounded-3xl">
              <Image
                src="/images/terrace.jpg"
                alt="Terrasse fleurie du Laura Spa"
                width={800}
                height={1000}
                className="h-full min-h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <Crown className="h-7 w-7 text-gold" />
                <h3 className="mt-3 font-serif text-3xl text-ivory">Rituel Hammam Oriental</h3>
                <ul className="mt-4 space-y-2">
                  {rituals[0].items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-ivory/85">
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Massage category cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {rituals.slice(1).map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="group flex flex-col rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl hover:shadow-forest/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage/25 text-forest transition-colors group-hover:bg-gold/20">
                  <cat.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-forest">{cat.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {cat.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-center gap-2.5 text-sm text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
