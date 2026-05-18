'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    quote: "I've tried every greens powder on the market. PRIMUS is the first one I've kept buying.",
    attribution: 'Maya R. — CrossFit Coach, Chicago',
  },
  {
    quote: "SHIFT changed my afternoons completely. No more 2 PM brain fog. I'm locked in every day.",
    attribution: 'Jasmine T. — Founder & CEO, Atlanta',
  },
  {
    quote: "Couldn't sleep properly for years. RECOVR fixed something I gave up trying to fix.",
    attribution: 'Danielle K. — Surgeon, New York',
  },
  {
    quote: "The system works because it thinks in terms of time, not just ingredients. That's different.",
    attribution: 'Priya S. — Nutritionist, London',
  },
  {
    quote: "Discipline doesn't market to me like I need fixing. They market to me like I'm capable. I notice that.",
    attribution: 'Alicia M. — Artist & Entrepreneur',
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-discipline-cream py-24 md:py-36 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.35em] uppercase text-discipline-sage font-medium">
            In Their Words
          </p>
        </div>

        <div className="relative min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="text-center absolute inset-0 flex flex-col items-center justify-center px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-8 h-px bg-discipline-gold mx-auto mb-8" />
              <blockquote className="text-discipline-black text-xl md:text-2xl lg:text-3xl font-light leading-relaxed tracking-wide max-w-3xl">
                &ldquo;{testimonials[current].quote}&rdquo;
              </blockquote>
              <p className="mt-8 text-discipline-black/40 text-xs tracking-[0.25em] uppercase">
                {testimonials[current].attribution}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 ${
                i === current
                  ? 'w-8 h-px bg-discipline-gold'
                  : 'w-3 h-px bg-discipline-black/20 hover:bg-discipline-black/40'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
