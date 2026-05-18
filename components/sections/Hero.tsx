'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen bg-discipline-black flex flex-col justify-center overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,169,97,0.06)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(139,157,131,0.04)_0%,_transparent_60%)]" />

      {/* Grid lines — editorial feel */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24">
        {/* Section label */}
        <motion.p
          className="text-discipline-gold text-xs tracking-[0.4em] uppercase font-medium mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Discipline Wellness Division
        </motion.p>

        {/* Main headline */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <h1 className="text-white font-black leading-[0.9] tracking-[-0.02em]">
            <span className="block text-[clamp(4rem,12vw,11rem)] uppercase">
              DISCIPLINE
            </span>
            <span className="block text-[clamp(1.5rem,4vw,3rem)] text-discipline-gold tracking-[0.15em] uppercase font-light mt-2 ml-1">
              is self-care.
            </span>
          </h1>
        </motion.div>

        {/* Subtext */}
        <motion.p
          className="text-white/50 text-sm md:text-base max-w-md leading-relaxed mb-12 font-light tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Three precision-formulated supplements. One daily ritual.
          Built for women who take their wellness as seriously as everything else.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <Button asChild size="lg" variant="primary">
            <Link href="/shop">Shop the System</Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link href="/system">The Daily Ritual</Link>
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-6 lg:left-12 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <ArrowDown size={14} className="text-discipline-gold animate-bounce" />
          <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        </motion.div>

        {/* Side label */}
        <motion.p
          className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 text-white/15 text-[10px] tracking-[0.4em] uppercase"
          style={{ writingMode: 'vertical-rl' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Primus · Shift · Recovr
        </motion.p>
      </div>

      {/* Bottom product strip */}
      <motion.div
        className="relative z-10 border-t border-white/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-3 divide-x divide-white/5">
            {[
              { name: 'PRIMUS', sub: 'Morning Greens', tag: '07:00 AM' },
              { name: 'SHIFT', sub: 'Midday Focus', tag: '12:00 PM' },
              { name: 'RECOVR', sub: 'Night Sleep', tag: '10:00 PM' },
            ].map((p) => (
              <Link
                key={p.name}
                href={`/shop/${p.name.toLowerCase()}`}
                className="group py-5 px-4 md:px-8 hover:bg-white/[0.02] transition-colors"
              >
                <p className="text-discipline-gold/60 text-[9px] tracking-[0.3em] uppercase mb-1">
                  {p.tag}
                </p>
                <p className="text-white text-sm font-bold tracking-[0.15em] group-hover:text-discipline-gold transition-colors">
                  {p.name}
                </p>
                <p className="text-white/30 text-[10px] tracking-wide">{p.sub}</p>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
