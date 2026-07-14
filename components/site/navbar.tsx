'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const links = [
  { href: '#philosophie', label: 'Philosophie' },
  { href: '#kine', label: 'Kinésithérapie' },
  { href: '#spa', label: 'Spa & Massages' },
  { href: '#yoga', label: 'Yoga & Pilates' },
  { href: '#restaurant', label: 'Restaurant' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 sm:px-7 ${
          scrolled ? 'glass shadow-lg shadow-forest/5' : 'bg-transparent'
        } ${scrolled ? 'mx-3 sm:mx-6' : 'mx-3 sm:mx-6'}`}
      >
        <a href="#top" className="flex items-baseline gap-2">
          <span
            className={`font-serif text-2xl font-semibold leading-none tracking-tight ${
              scrolled ? 'text-forest' : 'text-ivory'
            }`}
          >
            Laura
          </span>
          <span
            className={`text-[0.65rem] font-medium uppercase tracking-luxe ${
              scrolled ? 'text-gold' : 'text-gold'
            }`}
          >
            Spa
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm font-light transition-colors hover:text-gold ${
                  scrolled ? 'text-forest/80' : 'text-ivory/90'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-ivory transition-all hover:bg-olive md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            Réserver
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${
              scrolled ? 'text-forest' : 'text-ivory'
            }`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-forest/95 backdrop-blur-xl" />
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="relative flex h-full flex-col items-center justify-center gap-8 px-8"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory"
              >
                <X className="h-6 w-6" />
              </button>
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-serif text-3xl text-ivory"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-gold px-8 py-3 font-medium text-forest"
              >
                Réserver maintenant
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
