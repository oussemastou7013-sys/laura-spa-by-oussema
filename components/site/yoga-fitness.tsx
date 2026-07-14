'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Reveal } from './reveal'

const timeline = [
  { step: '01', title: 'Yoga Ashtanga Dynamique', desc: 'Un flow puissant qui synchronise souffle et mouvement pour renforcer et assouplir le corps.' },
  { step: '02', title: 'Pilates au Sol', desc: 'Travail en profondeur des muscles posturaux pour un centre solide et une meilleure conscience corporelle.' },
  { step: '03', title: 'Pilates Reformer', desc: 'Sur machines dédiées, un renforcement précis et sans impact, idéal pour la rééducation et la tonicité.' },
  { step: '04', title: 'Mobilité & Renforcement', desc: 'Des séances ciblées pour gagner en amplitude, en stabilité et en énergie au quotidien.' },
]

const levels = ['Tous niveaux', 'Débutants', 'Avancés']

export function YogaFitness() {
  return (
    <section id="yoga" className="relative overflow-hidden bg-olive py-24 text-ivory sm:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" />
                <span className="text-xs font-medium uppercase tracking-luxe text-ivory">
                  Laura Beauty &amp; Kiné
                </span>
              </div>
              <h2 className="mt-5 font-serif text-4xl font-medium leading-tight text-balance sm:text-5xl md:text-6xl">
                Yoga &amp; Pilates
              </h2>
              <p className="mt-4 font-serif text-2xl italic text-ivory/80">Find your balance.</p>
              <p className="mt-6 max-w-md leading-relaxed text-ivory/80">
                Un studio lumineux équipé de reformers professionnels, animé par des instructeurs
                certifiés. Rejoignez nos cours adaptés à chaque niveau pour cultiver force,
                souplesse et sérénité.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                {levels.map((lvl) => (
                  <span
                    key={lvl}
                    className="rounded-full border border-ivory/30 px-5 py-2 text-sm text-ivory/90"
                  >
                    {lvl}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-8 overflow-hidden rounded-3xl rounded-br-[5rem]">
                <Image
                  src="/images/pilates.jpg"
                  alt="Studio de Pilates avec reformers en bois au Laura Beauty & Kiné"
                  width={900}
                  height={650}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div className="absolute left-[27px] top-2 bottom-2 w-px bg-ivory/25" aria-hidden="true" />
            <ul className="space-y-8">
              {timeline.map((t, i) => (
                <motion.li
                  key={t.step}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  className="relative flex gap-6"
                >
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-lg text-gold">
                    {t.step}
                  </span>
                  <div className="rounded-3xl glass-dark p-6">
                    <h3 className="font-serif text-2xl text-ivory">{t.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/75">{t.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
