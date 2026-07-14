'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { SectionHeading } from './section-heading'

const reviews = [
  {
    name: 'Sonia B.',
    role: 'Cliente fidèle',
    text: 'Un havre de paix absolu. Le rituel hammam oriental est une pure merveille, et l\'accueil est d\'un raffinement rare. On ressort transformée.',
  },
  {
    name: 'Karim M.',
    role: 'Patient kinésithérapie',
    text: 'Le suivi du Dr. Boughattas a été déterminant dans ma rééducation. Un cadre apaisant qui rend chaque séance agréable. Je recommande vivement.',
  },
  {
    name: 'Leïla T.',
    role: 'Adepte du Pilates',
    text: 'Les cours de Pilates Reformer sont exceptionnels. Studio lumineux, instructeurs à l\'écoute et matériel professionnel. Mon équilibre, enfin retrouvé.',
  },
]

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          tone="light"
          eyebrow="Témoignages"
          title="Ils ont trouvé leur équilibre"
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="relative flex flex-col rounded-3xl glass-dark p-8"
            >
              <Quote className="h-8 w-8 text-gold/70" />
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-ivory/85">
                {r.text}
              </blockquote>
              <figcaption className="mt-6 border-t border-ivory/15 pt-5">
                <p className="font-serif text-lg text-ivory">{r.name}</p>
                <p className="text-sm text-ivory/60">{r.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
