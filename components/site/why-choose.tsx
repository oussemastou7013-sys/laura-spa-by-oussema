'use client'

import { motion } from 'framer-motion'
import {
  Leaf,
  Stethoscope,
  Crown,
  BadgeCheck,
  Dumbbell,
  Building2,
  UtensilsCrossed,
  HandHeart,
} from 'lucide-react'
import { SectionHeading } from './section-heading'

const reasons = [
  { icon: Leaf, title: 'Bien-être inspiré par la nature', desc: 'Une identité forestière apaisante dans chaque espace.' },
  { icon: Stethoscope, title: 'Kinésithérapie professionnelle', desc: 'Un suivi médical assuré par un physiothérapeute diplômé.' },
  { icon: Crown, title: 'Expérience spa de luxe', desc: 'Rituels signatures et hammam oriental raffinés.' },
  { icon: BadgeCheck, title: 'Soins certifiés', desc: 'Protocoles maîtrisés et produits de haute qualité.' },
  { icon: Dumbbell, title: 'Yoga & Pilates', desc: 'Studio équipé de reformers et cours tous niveaux.' },
  { icon: Building2, title: 'Installations premium', desc: 'Piscine intérieure, cabines et espaces d\'exception.' },
  { icon: UtensilsCrossed, title: 'Restaurant', desc: 'Une cuisine fraîche pour prolonger la détente.' },
  { icon: HandHeart, title: 'Accompagnement personnalisé', desc: 'Chaque parcours est conçu sur mesure pour vous.' },
]

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pourquoi nous choisir"
          title="L'excellence dans chaque détail"
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.6 }}
              className="group rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-xl hover:shadow-forest/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage/25 text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-ivory">
                <r.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-xl text-forest">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
