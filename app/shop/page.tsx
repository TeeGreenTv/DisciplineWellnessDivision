'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { products } from '@/lib/products'
import { ProductCard } from '@/components/sections/ProductCard'

type FilterType = 'all' | 'energy' | 'focus' | 'recovery'

const filters: { label: string; value: FilterType }[] = [
  { label: 'All Products', value: 'all' },
  { label: 'Energy', value: 'energy' },
  { label: 'Focus', value: 'focus' },
  { label: 'Recovery', value: 'recovery' },
]

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')

  const filtered = activeFilter === 'all'
    ? products
    : products.filter((p) => p.category === activeFilter)

  return (
    <div className="bg-discipline-white min-h-screen">
      {/* Page header */}
      <div className="bg-discipline-black pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.p
            className="text-discipline-gold text-xs tracking-[0.35em] uppercase font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            The Collection
          </motion.p>
          <motion.h1
            className="text-white text-5xl md:text-7xl font-black uppercase tracking-tight leading-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Shop
          </motion.h1>
          <motion.p
            className="text-white/40 text-sm mt-4 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Three products. One system. Built for women who don&apos;t cut corners.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        {/* Filters */}
        <div className="flex items-center gap-2 mb-12 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-5 py-2.5 text-xs tracking-[0.2em] uppercase font-semibold whitespace-nowrap transition-all duration-200 border ${
                activeFilter === filter.value
                  ? 'bg-discipline-black text-discipline-white border-discipline-black'
                  : 'bg-transparent text-discipline-black/50 border-discipline-black/20 hover:border-discipline-black hover:text-discipline-black'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-discipline-black/30 text-sm tracking-widest uppercase">
              No products in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
