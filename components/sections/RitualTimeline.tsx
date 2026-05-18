'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const ritualSteps = [
  {
    time: '07:00 AM',
    product: 'PRIMUS',
    subtitle: 'Morning Greens',
    tagline: 'Start disciplined.',
    instruction: 'Mix one scoop in cold water. Take before coffee. Start the day with intention.',
    color: '#8B9D83',
    slug: 'primus',
  },
  {
    time: '12:00 PM',
    product: 'SHIFT',
    subtitle: 'Midday Focus',
    tagline: 'Lock in.',
    instruction: 'Two capsules with water at lunch. Sustain. Don\'t let the afternoon win.',
    color: '#C9A961',
    slug: 'shift',
  },
  {
    time: '10:00 PM',
    product: 'RECOVR',
    subtitle: 'Night Sleep',
    tagline: 'Restore the discipline.',
    instruction: 'Three capsules 30 minutes before sleep. Recover completely. Repeat tomorrow.',
    color: '#D4A5A5',
    slug: 'recovr',
  },
]

export function RitualTimeline() {
  return (
    <section className="bg-discipline-black py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-20">
          <motion.p
            className="text-xs tracking-[0.35em] uppercase text-discipline-gold font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The Daily Ritual
          </motion.p>
          <motion.h2
            className="text-5xl md:text-6xl font-black tracking-tight uppercase leading-none text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Morning. Midday.
            <br />
            <span className="text-white/30">Night.</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-white/10" />

          <div className="grid md:grid-cols-3 gap-0 md:gap-0">
            {ritualSteps.map((step, i) => (
              <motion.div
                key={step.product}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
              >
                {/* Step number & connector */}
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className="w-4 h-4 rounded-full border-2 flex-shrink-0 relative z-10"
                    style={{ borderColor: step.color, backgroundColor: step.color + '30' }}
                  />
                  <div
                    className="flex-1 h-px md:hidden"
                    style={{ backgroundColor: step.color + '30' }}
                  />
                </div>

                <div className="md:pr-12">
                  <p className="text-white/30 text-xs tracking-[0.3em] uppercase mb-3">
                    {step.time}
                  </p>
                  <h3
                    className="text-3xl font-black tracking-[0.05em] uppercase mb-1"
                    style={{ color: step.color }}
                  >
                    {step.product}
                  </h3>
                  <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-5">
                    {step.subtitle}
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {step.instruction}
                  </p>
                  <p className="text-white/30 text-xs italic mb-6">
                    &ldquo;{step.tagline}&rdquo;
                  </p>
                  <Link
                    href={`/shop/${step.slug}`}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold transition-colors duration-200"
                    style={{ color: step.color }}
                  >
                    <span>Shop {step.product}</span>
                    <ArrowRight size={10} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <motion.div
          className="mt-20 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-white/30 text-xs tracking-[0.3em] uppercase">
            Zero Overlap · No Conflicts · Total Coverage
          </p>
          <Link
            href="/system"
            className="text-discipline-gold text-xs tracking-[0.3em] uppercase font-semibold hover:text-white transition-colors flex items-center gap-2"
          >
            Full System Breakdown
            <ArrowRight size={12} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
