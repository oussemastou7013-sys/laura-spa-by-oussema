'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useCallback, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionHeading } from './section-heading'

const images = [
  { src: '/images/pool.jpg', alt: 'Piscine intérieure de luxe', span: 'sm:row-span-2' },
  { src: '/images/lobby-green.jpg', alt: 'Hall d\'accueil vert', span: '' },
  { src: '/images/terrace.jpg', alt: 'Terrasse fleurie', span: '' },
  { src: '/images/treatment-room.jpg', alt: 'Salle de soins', span: 'sm:row-span-2' },
  { src: '/images/pilates.jpg', alt: 'Studio de Pilates', span: '' },
  { src: '/images/reception-green.jpg', alt: 'Réception', span: '' },
  { src: '/images/cafe-counter.jpg', alt: 'Café-restaurant', span: '' },
  { src: '/images/hydrafacial-machine.jpg', alt: 'Appareil Hydrafacial', span: '' },
  { src: '/images/laura-sign.jpg', alt: 'Enseigne Laura Spa', span: '' },
]

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)

  const close = useCallback(() => setIndex(null), [])
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [],
  )
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [],
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, close, prev, next])

  return (
    <section id="galerie" className="relative overflow-hidden bg-beige/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Galerie"
          title="Plongez dans notre univers"
          description="Une immersion visuelle au cœur des espaces Laura Spa, entre nature, lumière et raffinement."
        />

        <div className="mt-16 grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img, i) => (
            <motion.button
              type="button"
              key={img.src}
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.6 }}
              className={`group relative overflow-hidden rounded-2xl ${img.span}`}
            >
              <Image
                src={img.src || '/placeholder.svg'}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/30" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-forest/95 p-4 backdrop-blur-md"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Fermer"
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:bg-ivory/10"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Image précédente"
              className="absolute left-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:bg-ivory/10 sm:left-8"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[80vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[index].src || '/placeholder.svg'}
                alt={images[index].alt}
                width={1200}
                height={900}
                className="mx-auto max-h-[80vh] w-auto rounded-2xl object-contain"
              />
              <p className="mt-4 text-center text-sm text-ivory/80">{images[index].alt}</p>
            </motion.div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Image suivante"
              className="absolute right-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:bg-ivory/10 sm:right-8"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
