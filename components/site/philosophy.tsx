'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  Flower2,
  HeartPulse,
  Activity,
  Sparkles,
  Leaf,
  Dumbbell,
  Salad,
  UtensilsCrossed,
} from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const pillars = [
  { icon: Flower2, label: 'Spa de luxe' },
  { icon: HeartPulse, label: 'Kinésithérapie' },
  { icon: Activity, label: 'Réhabilitation fonctionnelle' },
  { icon: Sparkles, label: 'Beauté' },
  { icon: Leaf, label: 'Yoga' },
  { icon: Dumbbell, label: 'Pilates' },
  { icon: Salad, label: 'Art de vivre sain' },
  { icon: UtensilsCrossed, label: 'Restaurant' },
]

export function Philosophy() {
  return (
    <section id="philosophie" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Notre philosophie"
          title="Une destination bien-être complète"
          description="Niché sur la route touristique de Kantaoui, Laura Spa réunit en un même lieu l'excellence du spa, l'expertise médicale et l'art de vivre. Chaque instant est pensé pour restaurer l'équilibre entre le corps et l'esprit, dans une atmosphère inspirée par la nature."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl rounded-tr-[6rem]">
                <Image
                  src="/images/reception-green.jpg"
                  alt="Hall d'accueil vert olive du Laura Spa au sol en marbre damier"
                  width={900}
                  height={1200}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden rounded-2xl glass px-7 py-5 shadow-xl sm:block">
                <p className="font-serif text-4xl font-semibold text-forest">15+</p>
                <p className="text-sm text-muted-foreground">années d'expertise</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="font-serif text-2xl italic leading-relaxed text-olive sm:text-3xl">
                « Find your balance. »
              </p>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Du hammam oriental aux soins de kinésithérapie, du studio de yoga au restaurant
                gourmand, Laura Spa vous accompagne dans une expérience sensorielle globale.
                Notre approche mêle savoir-faire ancestral et technologies de pointe pour un
                bien-être durable.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-2">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.6 }}
                  className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-all hover:border-gold/40 hover:shadow-lg hover:shadow-forest/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage/25 text-forest transition-colors group-hover:bg-gold/20">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium text-forest">{p.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
