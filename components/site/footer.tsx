'use client'

import { Globe, Camera, MessageCircle, Phone, Mail, MapPin } from 'lucide-react'
import { WaveDivider } from './wave-divider'

const nav = [
  { href: '#philosophie', label: 'Philosophie' },
  { href: '#kine', label: 'Kinésithérapie' },
  { href: '#spa', label: 'Spa & Massages' },
  { href: '#yoga', label: 'Yoga & Pilates' },
  { href: '#restaurant', label: 'Restaurant' },
  { href: '#galerie', label: 'Galerie' },
]

const socials = [
  { icon: Globe, label: 'Facebook', href: '#' },
  { icon: Camera, label: 'Instagram', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/21624137008' },
]

export function Footer() {
  return (
    <footer className="relative bg-forest text-ivory">
      <WaveDivider className="-mt-px translate-y-[-1px]" flip color="var(--ivory)" />
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-8">
        <div className="grid gap-12 border-b border-ivory/15 pb-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-3xl font-semibold text-ivory">Laura</span>
              <span className="text-xs font-medium uppercase tracking-luxe text-gold">Spa</span>
            </div>
            <p className="mt-2 text-sm text-ivory/60">Laura Beauty &amp; Kiné</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/70">
              Destination bien-être 5 étoiles inspirée par la nature. Retrouvez votre équilibre,
              corps et esprit.
            </p>
            <p className="mt-6 font-serif text-xl italic text-sage">Find your balance.</p>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-luxe text-gold">Navigation</h3>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-luxe text-gold">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                Route touristique Narjes, Kantaoui — Hammam Sousse
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sage" />
                <a href="tel:+21624137008" className="transition-colors hover:text-gold">
                  24 13 70 08
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-sage" />
                <a
                  href="mailto:laura.stir71@gmail.com"
                  className="break-all transition-colors hover:text-gold"
                >
                  laura.stir71@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-luxe text-gold">Suivez-nous</h3>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-all hover:border-gold hover:bg-gold hover:text-forest"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-medium text-forest transition-colors hover:bg-ivory"
            >
              Réserver maintenant
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-center text-xs text-ivory/50 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Laura Spa · Laura Beauty &amp; Kiné. Tous droits réservés.</p>
          <p>Conçu avec soin, dans l&apos;esprit de la nature.</p>
        </div>
      </div>
    </footer>
  )
}
