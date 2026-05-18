'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { products } from '@/lib/products'
import { ProductCard } from './ProductCard'
import { Button } from '@/components/ui/Button'

export function TheSystem() {
  return (
    <section className="bg-discipline-white py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-discipline-sage font-medium mb-4">
              The Product System
            </p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight uppercase leading-none text-discipline-black">
              Three Products.
              <br />
              <span className="text-discipline-gold">One System.</span>
            </h2>
          </div>
          <div className="md:text-right">
            <p className="text-discipline-black/50 text-sm max-w-xs md:ml-auto mb-6 leading-relaxed">
              Each product serves a distinct window in your day.
              Together, they close every gap.
            </p>
            <Button asChild variant="ghost-dark" size="md">
              <Link href="/system">See How It Works</Link>
            </Button>
          </div>
        </div>

        {/* Product grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Bundle CTA */}
        <motion.div
          className="mt-16 border border-discipline-gold/20 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-discipline-gold mb-2">
              Best Value
            </p>
            <h3 className="text-2xl font-black uppercase tracking-wide text-discipline-black">
              The Complete System
            </h3>
            <p className="text-discipline-black/50 text-sm mt-1">
              All three. One ritual. Save $36.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-discipline-black/40 text-xs line-through">$204</p>
              <p className="text-discipline-black text-3xl font-black">$168</p>
            </div>
            <Button asChild size="lg" variant="primary">
              <Link href="/system">Build the System</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
