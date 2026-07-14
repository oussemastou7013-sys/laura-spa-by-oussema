'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Stethoscope, Bone, Waves, CheckCircle2 } from 'lucide-react'
import { Reveal } from './reveal'
import { FloatingLeaves } from './floating-leaves'

const highlights = [
  'Rééducation post-opératoire & traumatologie',
  'Kinésithérapie du sport & prévention',
  'Thérapie manuelle & drainage',
  'Programmes personnalisés de récupération',
]

export function Physiotherapy() {
  return (
    <section id="kine" className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      <FloatingLeaves count={10} />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl rounded-bl-[6rem]">
                <Image
                  src="/images/treatment-room.jpg"
                  alt="Salle de soins et de kinésithérapie du Laura Spa"
                  width={900}
                  height={1100}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -right-4 -top-4 flex h-24 w-24 flex-col items-center justify-center rounded-full glass-dark text-center sm:-right-6 sm:h-28 sm:w-28">
                <Stethoscope className="h-6 w-6 text-gold" />
                <span className="mt-1 text-[0.6rem] uppercase tracking-widest text-ivory/80">
                  Soin médical
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" />
                <span className="text-xs font-medium uppercase tracking-luxe text-gold">
                  Kinésithérapie & Réhabilitation
                </span>
              </div>
              <h2 className="mt-5 font-serif text-4xl font-medium leading-tight text-balance sm:text-5xl">
                Réhabilitation fonctionnelle
              </h2>
              <p className="mt-6 leading-relaxed text-ivory/75">
                Une expertise médicale au cœur de votre parcours bien-être. Notre cabinet de
                kinésithérapie associe le geste thérapeutique à un environnement apaisant pour
                accélérer votre récupération et restaurer votre mobilité.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex items-center gap-4 rounded-2xl glass-dark p-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                  <Bone className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-serif text-2xl">Dr. Boughattas Kais</p>
                  <p className="text-sm text-ivory/70">Physiothérapeute</p>
                </div>
              </div>
            </Reveal>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 text-sm text-ivory/85"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  {h}
                </motion.li>
              ))}
            </ul>

            <Reveal delay={0.2}>
              <a
                href="#contact"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-forest transition-all hover:scale-[1.03] hover:bg-ivory"
              >
                <Waves className="h-4 w-4" />
                Prendre rendez-vous
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
