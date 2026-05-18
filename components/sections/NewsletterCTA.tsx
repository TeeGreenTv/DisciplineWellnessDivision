'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function NewsletterCTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="bg-discipline-black py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-2xl">
          <motion.p
            className="text-xs tracking-[0.4em] uppercase text-discipline-gold font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Stay in the System
          </motion.p>
          <motion.h2
            className="text-5xl md:text-6xl font-black uppercase leading-none tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Join the
            <br />
            <span className="text-discipline-gold">Discipline.</span>
          </motion.h2>
          <motion.p
            className="text-white/40 text-sm leading-relaxed mb-12 max-w-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Protocols. Rituals. Formulation notes. Early access.
            For women who take their wellness seriously.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {submitted ? (
              <div className="flex items-center gap-4">
                <div className="w-8 h-px bg-discipline-gold" />
                <p className="text-white text-sm tracking-wide">
                  You&apos;re in. Welcome to the discipline.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 bg-white/5 border border-white/10 text-white placeholder-white/25 px-5 py-4 text-sm focus:outline-none focus:border-discipline-gold transition-colors"
                />
                <button
                  type="submit"
                  className="bg-discipline-gold text-discipline-black px-7 py-4 hover:bg-discipline-white transition-colors duration-300 flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Subscribe</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </motion.div>

          <motion.p
            className="text-white/20 text-xs mt-5 tracking-wide"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            No spam. Unsubscribe at any time.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
