'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/lib/products'
import { formatPrice } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="group"
    >
      <Link href={`/shop/${product.slug}`} className="block">
        {/* Product image area */}
        {/* TODO: Replace with brand photography */}
        <div
          className="relative aspect-[3/4] overflow-hidden mb-6"
          style={{ backgroundColor: product.color + '20' }}
        >
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{ backgroundColor: product.color + '10' }}
          />

          {/* Center product name */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p
                className="text-7xl font-black tracking-tighter opacity-10 select-none"
                style={{ color: product.color }}
              >
                {product.name}
              </p>
            </div>
          </div>

          {/* Hover reveal */}
          <div className="absolute inset-0 bg-discipline-black/90 flex flex-col justify-center items-start p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            <p className="text-discipline-gold text-xs tracking-[0.3em] uppercase mb-4">
              {product.subtitle}
            </p>
            <p className="text-white text-sm leading-relaxed mb-6">
              {product.description}
            </p>
            <ul className="space-y-2 mb-6">
              {product.benefits.slice(0, 3).map((benefit) => (
                <li key={benefit} className="text-white/60 text-xs flex items-start gap-2">
                  <span className="text-discipline-gold mt-0.5">—</span>
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 text-discipline-gold text-xs tracking-[0.2em] uppercase font-semibold">
              <span>View Product</span>
              <ArrowRight size={12} />
            </div>
          </div>

          {/* Ritual tag */}
          <div className="absolute top-4 left-4">
            <span className="bg-discipline-black/60 backdrop-blur-sm text-white/60 text-[9px] tracking-[0.25em] uppercase px-3 py-1.5">
              {product.ritual === 'morning' ? '07 AM' : product.ritual === 'midday' ? '12 PM' : '10 PM'}
            </span>
          </div>
        </div>

        {/* Product info */}
        <div>
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3 className="text-discipline-black font-black text-lg tracking-[0.1em] uppercase">
                {product.name}
              </h3>
              <p className="text-discipline-sage text-xs tracking-[0.2em] uppercase">
                {product.subtitle}
              </p>
            </div>
            <span className="text-discipline-black font-bold text-sm">
              {formatPrice(product.price)}
            </span>
          </div>
          <p className="text-discipline-black/50 text-xs mt-2 italic">
            &ldquo;{product.tagline}&rdquo;
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
