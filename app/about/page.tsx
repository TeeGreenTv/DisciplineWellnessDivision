'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

const manifesto = [
  {
    heading: 'Discipline is not punishment.',
    body: 'It\'s the decision to show up for yourself before the world demands it. Every morning you choose your routine, you choose yourself.',
  },
  {
    heading: 'Wellness shouldn\'t require guesswork.',
    body: 'We built a system, not a supplement. PRIMUS, SHIFT, and RECOVR cover every window of your day with precision — not hope.',
  },
  {
    heading: 'Premium means nothing without proof.',
    body: 'Every formula is third-party tested. Every dose is evidence-based. Every claim is backed. No proprietary blends. No hidden fillers.',
  },
  {
    heading: 'This is an extension, not a departure.',
    body: 'Discipline Wellness Division was born from Discipline Athletics — the same philosophy, applied to recovery, cognition, and daily nutrition.',
  },
]

export default function AboutPage() {
  return (
    <div className="bg-discipline-white min-h-screen">
      {/* Hero */}
      <div className="bg-discipline-black pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(139,157,131,0.06)_0%,_transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.p
            className="text-discipline-gold text-xs tracking-[0.4em] uppercase font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Story
          </motion.p>
          <motion.h1
            className="text-white font-black uppercase leading-none tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="block text-[clamp(3rem,8vw,8rem)]">Built on</span>
            <span className="block text-[clamp(3rem,8vw,8rem)] text-discipline-gold">principle.</span>
          </motion.h1>
        </div>
      </div>

      {/* Brand story */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          {/* TODO: Replace with brand photography */}
          <motion.div
            className="aspect-[4/5] bg-discipline-cream relative overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute inset-0 flex items-end p-10">
              <div>
                <div className="w-8 h-px bg-discipline-gold mb-4" />
                <p className="text-discipline-black/40 text-xs tracking-[0.3em] uppercase">
                  Discipline Wellness Division
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:pt-12"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="text-xs tracking-[0.35em] uppercase text-discipline-sage font-medium mb-6">
              The Origin
            </p>
            <h2 className="text-4xl font-black uppercase tracking-tight leading-tight text-discipline-black mb-8">
              The same standard.
              <br />
              A new category.
            </h2>
            <div className="space-y-5 text-discipline-black/60 text-sm leading-relaxed">
              <p>
                Discipline Athletics was built for athletes who refuse to cut corners in the gym.
                Discipline Wellness Division applies that same standard to what happens outside it —
                to the nutrition, cognition, and recovery that determine whether your effort compounds
                or collapses.
              </p>
              <p>
                We spent two years formulating. We tested on real women across real schedules — founders,
                athletes, executives, mothers. We didn&apos;t ship until the results were undeniable.
              </p>
              <p className="text-discipline-black font-medium">
                Three products. Three windows. One uncompromising system.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Manifesto */}
        <div className="border-t border-discipline-black/10 pt-20">
          <p className="text-xs tracking-[0.35em] uppercase text-discipline-sage font-medium mb-12">
            Why Discipline
          </p>
          <div className="grid md:grid-cols-2 gap-12">
            {manifesto.map((item, i) => (
              <motion.div
                key={item.heading}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border-l-2 border-discipline-gold/30 pl-6"
              >
                <h3 className="text-discipline-black font-bold text-lg mb-3 leading-snug">
                  {item.heading}
                </h3>
                <p className="text-discipline-black/50 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-discipline-black py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <p className="text-discipline-gold text-xs tracking-[0.4em] uppercase font-medium mb-6">
            Ready to Start
          </p>
          <h2 className="text-white text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-8">
            The system is waiting.
          </h2>
          <Button asChild size="lg" variant="primary">
            <Link href="/system">Build Your Ritual</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
