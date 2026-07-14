'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const pizzas = [
  'Margherita',
  'Tunno',
  '3 Jambon',
  'Végétarienne',
  'Poulet Champignon',
  'Super Pronto',
  '4 Fromages',
  'Mexicana',
  'Saumon',
]

const others = ['Panuzzo', 'Baguette', 'Calzone', 'Makloub', 'Suppléments']

export function Restaurant() {
  return (
    <section id="restaurant" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Restaurant & Café"
          title="Une pause gourmande après le soin"
          description="Prolongez votre moment de détente dans notre espace café-restaurant chaleureux. Une cuisine fraîche, faite maison, pour savourer l'instant en toute légèreté."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="group relative h-full overflow-hidden rounded-3xl">
              <Image
                src="/images/cafe-counter.jpg"
                alt="Comptoir du café-restaurant du Laura Spa avec vitrine gourmande"
                width={1000}
                height={800}
                className="h-full min-h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/70 to-transparent" />
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src="/images/coffee-shop.jpg"
                  alt="Salle du café-restaurant avec tables en fer forgé"
                  width={700}
                  height={500}
                  className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-3xl border border-border bg-card p-7">
                <h3 className="font-serif text-2xl text-forest">Nos Pizzas</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {pizzas.map((p) => (
                    <motion.span
                      key={p}
                      whileHover={{ y: -2 }}
                      className="rounded-full bg-sage/25 px-4 py-1.5 text-sm text-forest"
                    >
                      {p}
                    </motion.span>
                  ))}
                </div>
                <div className="mt-5 border-t border-border pt-5">
                  <p className="text-xs font-medium uppercase tracking-luxe text-gold">
                    Et aussi
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {others.map((o) => (
                      <span
                        key={o}
                        className="rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground"
                      >
                        {o}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
