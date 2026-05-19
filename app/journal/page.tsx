'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const articles = [
  {
    slug: 'why-your-morning-routine-is-failing',
    category: 'Nutrition',
    title: 'Why Your Morning Routine Is Failing You',
    excerpt: 'Most morning routines are built around comfort, not performance. Here\'s the difference — and how to close the gap.',
    date: 'Jun 12, 2024',
    readTime: '5 min',
  },
  {
    slug: 'the-science-of-afternoon-focus',
    category: 'Cognition',
    title: 'The Science of the Afternoon Focus Drop',
    excerpt: 'Your post-lunch crash isn\'t a willpower problem. It\'s a neurochemistry problem. SHIFT was built to solve it.',
    date: 'Jun 5, 2024',
    readTime: '7 min',
  },
  {
    slug: 'sleep-is-a-performance-variable',
    category: 'Recovery',
    title: 'Sleep Is the Most Underrated Performance Variable',
    excerpt: 'Elite athletes don\'t sleep more because they have time. They sleep more because they understand ROI.',
    date: 'May 28, 2024',
    readTime: '6 min',
  },
  {
    slug: 'adaptogens-explained',
    category: 'Ingredients',
    title: 'Adaptogens: What They Are, What They Actually Do',
    excerpt: 'Everyone is talking about adaptogens. Most explanations miss the mechanism. Here\'s the honest version.',
    date: 'May 20, 2024',
    readTime: '8 min',
  },
  {
    slug: 'discipline-vs-motivation',
    category: 'Mindset',
    title: 'Discipline vs. Motivation: The Wellness Industry Got It Backwards',
    excerpt: 'Motivation is a feeling. Discipline is a system. One disappears when you need it most. The other doesn\'t.',
    date: 'May 14, 2024',
    readTime: '4 min',
  },
  {
    slug: 'magnesium-forms-explained',
    category: 'Ingredients',
    title: 'Not All Magnesium Is the Same. Here\'s What to Look For.',
    excerpt: 'Magnesium oxide. Magnesium glycinate. Magnesium citrate. The form you choose determines whether it works.',
    date: 'May 7, 2024',
    readTime: '6 min',
  },
]

const categories = ['All', 'Nutrition', 'Cognition', 'Recovery', 'Ingredients', 'Mindset']

export default function JournalPage() {
  return (
    <div className="bg-discipline-white min-h-screen">
      {/* Header */}
      <div className="bg-discipline-black pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.p
            className="text-discipline-gold text-xs tracking-[0.4em] uppercase font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            The Discipline Journal
          </motion.p>
          <motion.h1
            className="text-white font-black uppercase leading-none tracking-tight text-[clamp(3rem,8vw,7rem)]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Journal
          </motion.h1>
          <motion.p
            className="text-white/40 text-sm mt-4 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Protocols, science, and the principles behind the system.
            No fluff. No filler.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        {/* Category filters */}
        <div className="flex gap-2 flex-wrap mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 text-xs tracking-[0.2em] uppercase font-semibold border transition-all duration-200 ${
                cat === 'All'
                  ? 'bg-discipline-black text-white border-discipline-black'
                  : 'bg-transparent text-discipline-black/40 border-discipline-black/20 hover:border-discipline-black hover:text-discipline-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured article */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Link href={`/journal/${articles[0].slug}`} className="group grid md:grid-cols-2 gap-0 border border-discipline-black/10 hover:border-discipline-black/30 transition-colors">
            {/* TODO: Replace with editorial photography */}
            <div className="aspect-video md:aspect-auto bg-discipline-black relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-discipline-sage/20 to-transparent" />
              <div className="absolute top-6 left-6">
                <span className="bg-discipline-gold text-discipline-black text-[9px] tracking-[0.2em] uppercase font-bold px-3 py-1.5">
                  {articles[0].category}
                </span>
              </div>
            </div>
            <div className="p-10 flex flex-col justify-center">
              <p className="text-discipline-black/30 text-xs tracking-[0.2em] uppercase mb-4">
                {articles[0].date} · {articles[0].readTime} read
              </p>
              <h2 className="text-3xl font-black uppercase tracking-tight leading-tight text-discipline-black mb-4 group-hover:text-discipline-gold transition-colors">
                {articles[0].title}
              </h2>
              <p className="text-discipline-black/50 text-sm leading-relaxed">
                {articles[0].excerpt}
              </p>
              <div className="mt-6 w-8 h-px bg-discipline-gold group-hover:w-16 transition-all duration-300" />
            </div>
          </Link>
        </motion.div>

        {/* Article grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.slice(1).map((article, i) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link href={`/journal/${article.slug}`} className="group block">
                {/* TODO: Replace with editorial photography */}
                <div className="aspect-video bg-discipline-cream relative overflow-hidden mb-5">
                  <div className="absolute top-4 left-4">
                    <span className="bg-discipline-white/80 text-discipline-black text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1">
                      {article.category}
                    </span>
                  </div>
                </div>
                <p className="text-discipline-black/30 text-xs tracking-[0.2em] uppercase mb-3">
                  {article.date} · {article.readTime} read
                </p>
                <h3 className="text-lg font-black uppercase tracking-tight leading-tight text-discipline-black mb-3 group-hover:text-discipline-gold transition-colors">
                  {article.title}
                </h3>
                <p className="text-discipline-black/50 text-xs leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="mt-4 w-6 h-px bg-discipline-gold/40 group-hover:w-12 group-hover:bg-discipline-gold transition-all duration-300" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
