import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Discipline Wellness Division',
  description: 'Premium women\'s wellness supplements. Discipline is self-care.',
  keywords: ['wellness', 'supplements', 'women\'s health', 'greens', 'nootropics', 'sleep support'],
  openGraph: {
    title: 'Discipline Wellness Division',
    description: 'Discipline is self-care.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-poppins">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
