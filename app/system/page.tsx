'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/lib/products'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'

const systemSteps = [
  {
    number: '01',
    time: '07:00 AM',
    product: products[0],
    description: 'The day starts here. PRIMUS lays the nutritional groundwork — 22 functional ingredients to alkalize, energize, and prime your gut for everything ahead. You\'re not starting from zero. You\'re starting from a position of strength.',
  },
  {
    number: '02',
    time: '12:00 PM',
    product: products[1],
    description: 'Midday is where discipline gets tested. SHIFT defends your focus when the day tries to fracture it. Nootropics, adaptogens, and B-vitamins working in concert to keep you sharp, calm, and locked in through the hardest hours.',
  },
  {
    number: '03',
    time: '10:00 PM',
    product: products[2],
    description: "The night is when your body does its real work. RECOVR creates the conditions for deep, restorative sleep — dropping core temperature, quieting cortisol, and supporting the hormonal cycles that make you stronger by morning. You earn tomorrow tonight.",
  },
]

const bundleTotal = products.reduce((sum, p) => sum + p.price, 0)
const bundlePrice = 168

export default function SystemPage() {
  return (
    <div className="bg-discipline-white min-h-screen">
      {/* Hero */}
      <div className="bg-discipline-black pt-32 pb-24 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,97,0.05)_0%,_transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.p
            className="text-discipline-gold text-xs tracking-[0.4em] uppercase font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            The Daily Protocol
          </motion.p>
          <motion.h1
            className="text-white font-black uppercase leading-none tracking-tight mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="block text-[clamp(3rem,8vw,8rem)]">The System.</span>
          </motion.h1>
          <motion.p
            className="text-white/40 text-sm max-w-md leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Three products. Three windows. Total coverage.
            This is not a supplement routine. It&apos;s a system — and systems produce consistent results.
          </motion.p>
        </div>
      </div>

      {/* System walkthrough */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="space-y-32">
          {systemSteps.map((step, i) => (
            <motion.div
              key={step.number}
              className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8 }}
            >
              {/* Visual */}
              {/* TODO: Replace with brand photography */}
              <div
                className="aspect-square relative overflow-hidden"
                style={{ backgroundColor: step.product.color + '15' }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <p
                    className="text-[10rem] font-black tracking-tighter select-none leading-none"
                    style={{ color: step.product.color, opacity: 0.08 }}
                  >
                    {step.product.name}
                  </p>
                </div>
                <div className="absolute top-6 left-6">
                  <p className="text-white/40 text-xs tracking-[0.3em] uppercase">{step.time}</p>
                </div>
                <div className="absolute bottom-6 right-6">
                  <p
                    className="text-xs tracking-[0.2em] uppercase font-bold"
                    style={{ color: step.product.color }}
                  >
                    Step {step.number}
                  </p>
                </div>
              </div>

              {/* Copy */}
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-discipline-black/30 font-medium mb-4">
                  {step.time}
                </p>
                <h2
                  className="text-6xl font-black uppercase tracking-tight leading-none mb-2"
                  style={{ color: step.product.color }}
                >
                  {step.product.name}
                </h2>
                <p className="text-discipline-black/40 text-sm tracking-[0.2em] uppercase mb-8">
                  {step.product.subtitle}
                </p>
                <p className="text-discipline-black/70 text-sm leading-relaxed mb-8 max-w-md">
                  {step.description}
                </p>
                <ul className="space-y-2 mb-10">
                  {step.product.benefits.slice(0, 4).map((b) => (
                    <li key={b} className="flex items-start gap-3 text-xs text-discipline-black/50">
                      <span style={{ color: step.product.color }}>—</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-6">
                  <span className="text-2xl font-black text-discipline-black">
                    {formatPrice(step.product.price)}
                  </span>
                  <Link
                    href={`/shop/${step.product.slug}`}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-discipline-black/50 hover:text-discipline-black transition-colors"
                  >
                    View Product
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bundle offer */}
      <div className="bg-discipline-black py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-discipline-gold text-xs tracking-[0.35em] uppercase font-medium mb-4">
                The Complete System
              </p>
              <h2 className="text-white text-5xl md:text-6xl font-black uppercase leading-none tracking-tight mb-6">
                All Three.
                <br />
                One Price.
              </h2>
              <p className="text-white/40 text-sm leading-relaxed max-w-md mb-8">
                The system works because the products were designed to work together.
                Stack them. Trust the protocol. Measure the results.
              </p>
              <div className="flex items-center gap-4 mb-8">
                <div>
                  <p className="text-white/30 text-sm line-through">{formatPrice(bundleTotal)}</p>
                  <p className="text-white text-4xl font-black">{formatPrice(bundlePrice)}</p>
                  <p className="text-discipline-gold text-xs mt-1">
                    Save {formatPrice(bundleTotal - bundlePrice)}
                  </p>
                </div>
              </div>
              <Button size="xl" variant="primary">
                Add System Bundle to Cart
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {products.map((p, i) => (
                <motion.div
                  key={p.id}
                  className="aspect-square relative overflow-hidden"
                  style={{ backgroundColor: p.color + '20' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="absolute inset-0 flex items-end p-4">
                    <p
                      className="text-xs font-bold tracking-[0.15em] uppercase"
                      style={{ color: p.color }}
                    >
                      {p.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
