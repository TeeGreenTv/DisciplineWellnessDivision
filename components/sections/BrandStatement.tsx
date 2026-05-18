'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function BrandStatement() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="bg-discipline-cream py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left — visual block */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
          >
            {/* TODO: Replace with brand photography */}
            <div className="aspect-[3/4] bg-discipline-black relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-discipline-sage/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="w-8 h-px bg-discipline-gold mb-4" />
                <p className="text-white text-xs tracking-[0.3em] uppercase font-light">
                  Built on purpose.
                </p>
              </div>
            </div>
            {/* Offset accent block */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-discipline-gold/20 -z-10" />
          </motion.div>

          {/* Right — manifesto copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <p className="text-xs tracking-[0.35em] uppercase text-discipline-sage font-medium mb-6">
              Our Philosophy
            </p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-discipline-black uppercase mb-8">
              Wellness is not an
              <br />
              <span className="text-discipline-gold">indulgence.</span>
              <br />
              It&apos;s infrastructure.
            </h2>
            <div className="space-y-5 text-discipline-black/60 text-sm leading-relaxed">
              <p>
                We built Discipline Wellness Division for the woman who runs on precision —
                not on hope. Who doesn&apos;t have time to guess what her supplements are actually doing.
              </p>
              <p>
                Every product in the Discipline system has a time, a purpose, and a result.
                Morning. Midday. Night. Your body has a rhythm. We support it.
              </p>
              <p className="text-discipline-black font-medium">
                Discipline is not restriction. It&apos;s the highest form of self-respect.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="w-8 h-px bg-discipline-gold" />
              <span className="text-xs tracking-[0.3em] uppercase text-discipline-sage">
                The Discipline Standard
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
