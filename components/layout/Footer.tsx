'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const footerLinks = {
  Shop: [
    { label: 'PRIMUS — Morning Greens', href: '/shop/primus' },
    { label: 'SHIFT — Midday Focus', href: '/shop/shift' },
    { label: 'RECOVR — Night Sleep', href: '/shop/recovr' },
    { label: 'The System Bundle', href: '/system' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'The System', href: '/system' },
    { label: 'Journal', href: '/journal' },
    { label: 'Discipline Athletics', href: '#' },
  ],
  Support: [
    { label: 'FAQ', href: '#' },
    { label: 'Shipping & Returns', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Wholesale', href: '#' },
  ],
}

export function Footer() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEmail('')
  }

  return (
    <footer className="bg-discipline-black text-discipline-white">
      {/* Newsletter strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-discipline-gold mb-2">
              The Discipline Newsletter
            </p>
            <h3 className="text-2xl md:text-3xl font-bold tracking-wide">
              JOIN THE DISCIPLINE.
            </h3>
            <p className="text-white/50 text-sm mt-1">
              Protocols, rituals, and early access. No noise.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex w-full max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 bg-white/5 border border-white/10 text-white placeholder-white/30 px-5 py-3 text-sm focus:outline-none focus:border-discipline-gold transition-colors"
            />
            <button
              type="submit"
              className="bg-discipline-gold text-discipline-black px-6 py-3 hover:bg-discipline-white transition-colors duration-300"
            >
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-6">
              <p className="text-discipline-white text-sm tracking-[0.35em] uppercase font-bold">
                Discipline
              </p>
              <p className="text-discipline-gold text-xs tracking-[0.25em] uppercase">
                Wellness Division
              </p>
            </div>
            <p className="text-white/40 text-xs leading-relaxed max-w-xs">
              Discipline is self-care. Three products. One system. Zero excuses.
            </p>
            <div className="mt-6 w-8 h-px bg-discipline-gold" />
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-xs tracking-[0.25em] uppercase text-white/40 mb-5 font-medium">
                {category}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-discipline-gold text-xs tracking-wide transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs tracking-wide">
            © 2024 Discipline Wellness Division. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-white/30 hover:text-white/60 text-xs tracking-wide transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
