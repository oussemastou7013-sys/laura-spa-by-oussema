import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { Philosophy } from '@/components/site/philosophy'
import { Physiotherapy } from '@/components/site/physiotherapy'
import { SpaMassages } from '@/components/site/spa-massages'
import { BeautyCare } from '@/components/site/beauty-care'
import { YogaFitness } from '@/components/site/yoga-fitness'
import { Restaurant } from '@/components/site/restaurant'
import { Gallery } from '@/components/site/gallery'
import { WhyChoose } from '@/components/site/why-choose'
import { Testimonials } from '@/components/site/testimonials'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Philosophy />
      <Physiotherapy />
      <SpaMassages />
      <BeautyCare />
      <YogaFitness />
      <Restaurant />
      <Gallery />
      <WhyChoose />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
