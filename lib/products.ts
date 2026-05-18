export interface Product {
  id: string
  slug: string
  name: string
  subtitle: string
  tagline: string
  description: string
  longDescription: string
  price: number
  category: 'energy' | 'focus' | 'recovery'
  ritual: 'morning' | 'midday' | 'night'
  color: string
  accentColor: string
  benefits: string[]
  ingredients: { name: string; amount: string; benefit: string }[]
  howToUse: string
  pairWith: string[]
}

export const products: Product[] = [
  {
    id: 'primus',
    slug: 'primus',
    name: 'PRIMUS',
    subtitle: 'Morning Greens',
    tagline: 'Start disciplined.',
    description: 'Greens powder for morning energy, gut health, and clean nutrition.',
    longDescription: 'PRIMUS is your foundation. A premium greens powder built for women who refuse to compromise. Spirulina, chlorella, ashwagandha, and 22 functional ingredients in one clean scoop. No fillers. No proprietary blends hiding weak doses. Just what you need, at the dose that works.',
    price: 74,
    category: 'energy',
    ritual: 'morning',
    color: '#8B9D83',
    accentColor: '#C9A961',
    benefits: [
      'Sustained morning energy without the crash',
      'Gut microbiome support with prebiotics and probiotics',
      'Alkalizing greens to reduce inflammation',
      'Adaptogens for cortisol management',
      'Clean nutrition to fill dietary gaps',
    ],
    ingredients: [
      { name: 'Spirulina', amount: '2000mg', benefit: 'Protein-dense superfood, anti-inflammatory' },
      { name: 'Chlorella', amount: '1000mg', benefit: 'Heavy metal detox, digestive support' },
      { name: 'Ashwagandha KSM-66', amount: '600mg', benefit: 'Cortisol balance, stress adaptogen' },
      { name: 'Wheatgrass', amount: '1500mg', benefit: 'Alkalizing, rich in chlorophyll' },
      { name: 'Probiotic Blend', amount: '5B CFU', benefit: 'Gut flora balance and immunity' },
      { name: 'Prebiotic Fiber', amount: '2000mg', benefit: 'Feeds healthy gut bacteria' },
    ],
    howToUse: 'Mix one scoop with 8–12 oz of cold water or your morning smoothie. Best taken within 30 minutes of waking, before coffee. Empty stomach preferred.',
    pairWith: ['shift', 'recovr'],
  },
  {
    id: 'shift',
    slug: 'shift',
    name: 'SHIFT',
    subtitle: 'Midday Focus',
    tagline: 'Lock in.',
    description: 'Nootropic + adaptogen blend for sustained focus and mental clarity.',
    longDescription: "SHIFT is the afternoon answer. When energy dips and focus fractures, SHIFT recalibrates. Lion's mane, rhodiola, L-theanine, and alpha-GPC — a precision-formulated nootropic stack designed around how the female brain actually works. No jitters. No dependency. Just clarity.",
    price: 68,
    category: 'focus',
    ritual: 'midday',
    color: '#C9A961',
    accentColor: '#8B9D83',
    benefits: [
      'Sustained mental focus without stimulants',
      'Mood stabilization through adaptogen support',
      "Neuroplasticity support via Lion's Mane",
      'Reduced mental fatigue and brain fog',
      'Clean cognitive energy through midday',
    ],
    ingredients: [
      { name: "Lion's Mane", amount: '1000mg', benefit: 'NGF production, cognitive function' },
      { name: 'Rhodiola Rosea', amount: '500mg', benefit: 'Mental stamina, fatigue resistance' },
      { name: 'L-Theanine', amount: '200mg', benefit: 'Calm focus, alpha wave production' },
      { name: 'Alpha-GPC', amount: '300mg', benefit: 'Acetylcholine precursor, memory support' },
      { name: 'Bacopa Monnieri', amount: '300mg', benefit: 'Long-term memory, learning enhancement' },
      { name: 'B-Vitamin Complex', amount: 'Full spectrum', benefit: 'Energy metabolism, neural health' },
    ],
    howToUse: 'Take 2 capsules with water between 12–2 PM. Pairs well with a light meal. Do not exceed 2 servings per day.',
    pairWith: ['primus', 'recovr'],
  },
  {
    id: 'recovr',
    slug: 'recovr',
    name: 'RECOVR',
    subtitle: 'Night Sleep Capsules',
    tagline: 'Restore the discipline.',
    description: 'Magnesium + sleep support capsules for recovery and deep rest.',
    longDescription: "RECOVR closes the loop. Sleep is the most underrated performance variable. RECOVR combines magnesium glycinate, apigenin, L-glycine, and reishi mushroom to guide your body into deep, restorative rest. Wake up recovered. Wake up ready.",
    price: 62,
    category: 'recovery',
    ritual: 'night',
    color: '#D4A5A5',
    accentColor: '#0A0A0A',
    benefits: [
      'Faster sleep onset — average 15 minutes faster',
      'Deeper slow-wave and REM sleep cycles',
      'Muscle recovery and reduced soreness overnight',
      'Hormone balance support during rest',
      'Cortisol reduction for stress-free mornings',
    ],
    ingredients: [
      { name: 'Magnesium Glycinate', amount: '400mg', benefit: 'Sleep quality, muscle relaxation' },
      { name: 'Apigenin', amount: '50mg', benefit: 'Anxiolytic, GABA receptor modulation' },
      { name: 'L-Glycine', amount: '2000mg', benefit: 'Core body temp reduction, deep sleep' },
      { name: 'Reishi Mushroom', amount: '500mg', benefit: 'Immune support, sleep latency reduction' },
      { name: 'L-Theanine', amount: '100mg', benefit: 'Relaxation without sedation' },
      { name: 'Zinc Picolinate', amount: '15mg', benefit: 'Testosterone balance, immune function' },
    ],
    howToUse: 'Take 3 capsules 30–60 minutes before sleep. Best on an empty stomach. Avoid screens after taking for optimal effect.',
    pairWith: ['primus', 'shift'],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
