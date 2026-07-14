'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, MessageCircle, Send, Clock } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const phones = ['24 13 70 08', '56 25 28 04', '29 38 98 54']
const whatsappNumber = '21624137008'
const mapsQuery = encodeURIComponent('Laura Spa Route touristique Narjes Kantaoui Hammam Sousse')

const services = [
  'Spa & Massages',
  'Hammam Oriental',
  'Kinésithérapie',
  'Soin Visage / Hydrafacial',
  'Yoga',
  'Pilates',
  'Autre',
]

export function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: services[0], message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Bonjour Laura Spa, je souhaite réserver.%0A%0ANom : ${form.name}%0ATéléphone : ${form.phone}%0AService : ${form.service}%0AMessage : ${form.message}`
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank')
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Contact & Réservation"
          title="Offrez-vous une parenthèse"
          description="Réservez votre soin ou votre séance. Notre équipe vous accueille sur la route touristique de Kantaoui, à Hammam Sousse."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Info + map */}
          <Reveal>
            <div className="flex h-full flex-col gap-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-border bg-card p-6">
                  <MapPin className="h-6 w-6 text-gold" />
                  <p className="mt-3 font-serif text-lg text-forest">Adresse</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Route touristique Narjes, Kantaoui
                    <br />
                    VHVR+7Q · Hammam Sousse
                  </p>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6">
                  <Phone className="h-6 w-6 text-gold" />
                  <p className="mt-3 font-serif text-lg text-forest">Téléphone</p>
                  <ul className="mt-1 space-y-1">
                    {phones.map((p) => (
                      <li key={p}>
                        <a
                          href={`tel:+216${p.replace(/\s/g, '')}`}
                          className="text-sm text-muted-foreground transition-colors hover:text-forest"
                        >
                          {p}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6">
                  <Mail className="h-6 w-6 text-gold" />
                  <p className="mt-3 font-serif text-lg text-forest">Email</p>
                  <a
                    href="mailto:laura.stir71@gmail.com"
                    className="mt-1 block break-all text-sm text-muted-foreground transition-colors hover:text-forest"
                  >
                    laura.stir71@gmail.com
                  </a>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6">
                  <Clock className="h-6 w-6 text-gold" />
                  <p className="mt-3 font-serif text-lg text-forest">Horaires</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Tous les jours
                    <br />
                    9h00 — 20h00
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-olive px-6 py-3.5 text-sm font-medium text-ivory transition-all hover:bg-forest"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={`tel:+216${phones[0].replace(/\s/g, '')}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-forest px-6 py-3.5 text-sm font-medium text-forest transition-all hover:bg-forest hover:text-ivory"
                >
                  <Phone className="h-4 w-4" /> Appeler
                </a>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block flex-1 overflow-hidden rounded-3xl"
              >
                <Image
                  src="/images/laura-sign.jpg"
                  alt="Enseigne Laura Spa sur la route touristique de Kantaoui"
                  width={800}
                  height={400}
                  className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-forest/50 transition-colors group-hover:bg-forest/40">
                  <span className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-forest">
                    <MapPin className="h-4 w-4" /> Voir sur Google Maps
                  </span>
                </div>
              </a>
            </div>
          </Reveal>

          {/* Reservation form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-xl shadow-forest/5 sm:p-10"
            >
              <h3 className="font-serif text-3xl text-forest">Formulaire de réservation</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Renseignez vos informations, nous vous confirmons par WhatsApp.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-forest">
                    Nom complet
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-2xl border border-border bg-ivory px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-gold"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-forest">
                    Téléphone
                  </label>
                  <input
                    id="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-2xl border border-border bg-ivory px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-gold"
                    placeholder="+216 ..."
                  />
                </div>
                <div>
                  <label htmlFor="service" className="mb-2 block text-sm font-medium text-forest">
                    Service souhaité
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-2xl border border-border bg-ivory px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-gold"
                  >
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-forest">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none rounded-2xl border border-border bg-ivory px-4 py-3 text-sm text-forest outline-none transition-colors focus:border-gold"
                    placeholder="Date, heure souhaitée, précisions..."
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-sm font-medium text-ivory transition-colors hover:bg-olive"
              >
                <Send className="h-4 w-4" /> Envoyer ma demande
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
