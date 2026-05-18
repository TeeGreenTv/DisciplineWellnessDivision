import { Hero } from '@/components/sections/Hero'
import { BrandStatement } from '@/components/sections/BrandStatement'
import { TheSystem } from '@/components/sections/TheSystem'
import { RitualTimeline } from '@/components/sections/RitualTimeline'
import { Testimonials } from '@/components/sections/Testimonials'
import { NewsletterCTA } from '@/components/sections/NewsletterCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStatement />
      <TheSystem />
      <RitualTimeline />
      <Testimonials />
      <NewsletterCTA />
    </>
  )
}
