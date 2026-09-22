import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Outfit, Inter } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Ecommotive, Amazon & eBay Account Specialists',
  description:
    'Full-service ecommerce reinstatement and growth consultancy. We help Amazon and eBay sellers get back online and scale with confidence.',
  applicationName: 'Ecommotive',
  authors: [{ name: 'Ecommotive' }],
  keywords: [
    'Amazon reinstatement',
    'eBay reinstatement',
    'Amazon POA',
    'ecommerce consultancy',
    'LLC formation',
    'Amazon account health',
  ],
  openGraph: {
    title: 'Ecommotive — Amazon & eBay Account Specialists',
    description:
      'Reinstatement, custom POAs, LLC formation, virtual banking, and ongoing account health for Amazon and eBay sellers.',
    siteName: 'Ecommotive',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ecommotive — Amazon & eBay Account Specialists',
    description:
      'Reinstatement, custom POAs, LLC formation, and ongoing account health for Amazon and eBay sellers.',
  },
  icons: {
    icon: [
      { url: '/logoo.png', media: '(prefers-color-scheme: light)' },
      { url: '/logoo.png', media: '(prefers-color-scheme: dark)' },
      { url: '/logoo.png', type: 'image/png' },
    ],
    apple: '/logoo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} bg-[#07111e]`}
    >
      <body className="antialiased bg-[#07111e]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}