'use client'

import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Plus, Minus, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { products, getProductBySlug } from '@/lib/products'
import { ProductCard } from '@/components/sections/ProductCard'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'

interface ProductPageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  return <ProductPageContent product={product} />
}

function ProductPageContent({ product }: { product: ReturnType<typeof getProductBySlug> }) {
  if (!product) return null
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'how-to-use'>('benefits')

  const pairWithProducts = products.filter((p) => product.pairWith.includes(p.slug))

  return (
    <div className="bg-discipline-white min-h-screen">
      {/* Back nav */}
      <div className="pt-24 pb-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-discipline-black/40 hover:text-discipline-black text-xs tracking-[0.2em] uppercase transition-colors"
          >
            <ArrowLeft size={12} />
            Back to Shop
          </Link>
        </div>
      </div>

      {/* Main product layout */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Product image */}
          <motion.div
            className="sticky top-24"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* TODO: Replace with brand photography */}
            <div
              className="aspect-square relative overflow-hidden"
              style={{ backgroundColor: product.color + '15' }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p
                    className="text-[12rem] font-black tracking-tighter opacity-8 select-none leading-none"
                    style={{ color: product.color, opacity: 0.08 }}
                  >
                    {product.name}
                  </p>
                </div>
              </div>
              <div className="absolute top-6 left-6">
                <span
                  className="text-xs tracking-[0.25em] uppercase px-3 py-1.5 font-medium"
                  style={{ color: product.color, backgroundColor: product.color + '15' }}
                >
                  {product.ritual === 'morning' ? '07 AM' : product.ritual === 'midday' ? '12 PM' : '10 PM'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Product details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="text-xs tracking-[0.35em] uppercase font-medium mb-3" style={{ color: product.color }}>
              {product.subtitle}
            </p>
            <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tight leading-none text-discipline-black mb-3">
              {product.name}
            </h1>
            <p className="text-discipline-black/40 text-sm italic mb-8">
              &ldquo;{product.tagline}&rdquo;
            </p>
            <p className="text-discipline-black/60 text-sm leading-relaxed mb-8 max-w-md">
              {product.longDescription}
            </p>

            {/* Price & qty */}
            <div className="flex items-center gap-8 mb-8">
              <span className="text-4xl font-black text-discipline-black">
                {formatPrice(product.price)}
              </span>
              <div className="flex items-center border border-discipline-black/20">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-discipline-black/5 transition-colors"
                >
                  <Minus size={12} />
                </button>
                <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-discipline-black/5 transition-colors"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>

            <div className="flex gap-3 mb-12">
              <Button size="lg" variant="primary" className="flex-1">
                Add to Cart — {formatPrice(product.price * qty)}
              </Button>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-4 mb-12 py-6 border-y border-discipline-black/10">
              {[
                { label: 'Free Shipping', sub: 'Orders over $60' },
                { label: '30-Day Returns', sub: 'No questions asked' },
                { label: 'Third-Party Tested', sub: 'COA available' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="text-discipline-black text-[10px] font-bold tracking-[0.15em] uppercase">
                    {item.label}
                  </p>
                  <p className="text-discipline-black/40 text-[10px] mt-0.5">{item.sub}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="border-b border-discipline-black/10 flex gap-0 mb-8">
              {([
                { key: 'benefits', label: 'Benefits' },
                { key: 'ingredients', label: 'Ingredients' },
                { key: 'how-to-use', label: 'How to Use' },
              ] as const).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`pb-3 px-4 text-xs tracking-[0.2em] uppercase font-semibold transition-colors border-b-2 -mb-px ${
                    activeTab === tab.key
                      ? 'border-discipline-gold text-discipline-black'
                      : 'border-transparent text-discipline-black/30 hover:text-discipline-black/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'benefits' && (
              <ul className="space-y-3">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-discipline-black/70">
                    <span className="text-discipline-gold font-bold mt-0.5">—</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'ingredients' && (
              <div className="space-y-4">
                {product.ingredients.map((ing) => (
                  <div key={ing.name} className="flex items-start justify-between gap-4 py-3 border-b border-discipline-black/5 last:border-0">
                    <div>
                      <p className="text-sm font-semibold text-discipline-black">{ing.name}</p>
                      <p className="text-discipline-black/40 text-xs mt-0.5">{ing.benefit}</p>
                    </div>
                    <span className="text-discipline-gold text-xs font-bold tracking-wide whitespace-nowrap">
                      {ing.amount}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'how-to-use' && (
              <div>
                <p className="text-sm text-discipline-black/70 leading-relaxed">
                  {product.howToUse}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Pair With section */}
      {pairWithProducts.length > 0 && (
        <div className="bg-discipline-cream py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <p className="text-xs tracking-[0.35em] uppercase text-discipline-sage font-medium mb-3">
              Complete the System
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight text-discipline-black mb-12">
              Pair {product.name} With
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl">
              {pairWithProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
