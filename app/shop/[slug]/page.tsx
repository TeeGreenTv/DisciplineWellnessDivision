import { notFound } from 'next/navigation'
import { products, getProductBySlug } from '@/lib/products'
import { ProductPageClient } from './ProductPageClient'

interface ProductPageProps {
  params: { slug: string }
}

// Server Component — generateStaticParams cannot coexist with 'use client'
export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  return <ProductPageClient product={product} />
}
