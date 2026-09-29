import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Outfit, Inter } from 'next/font/google'
import './globals.css'

const SITE_URL = 'https://www.ecommotive.com'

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
  metadataBase: new URL(SITE_URL),
  title: 'Ecommotive — Amazon & eBay Account Specialists',
  description:
    'Full-service ecommerce reinstatement and growth consultancy. We help Amazon and eBay sellers get back online and scale with confidence.',
  applicationName: 'Ecommotive',
  authors: [{ name: 'Ecommotive' }],
  alternates: { canonical: '/' },
  keywords: [
    'Ecommotive',
    'Amazon reinstatement',
    'eBay reinstatement',
    'Amazon POA',
    'ecommerce consultancy',
    'LLC formation',
    'Amazon account health',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    // Paste the code from Google Search Console (HTML tag method)
    google: 'PASTE_YOUR_GOOGLE_VERIFICATION_CODE',
  },
  openGraph: {
    title: 'Ecommotive — Amazon & eBay Account Specialists',
    description:
      'Reinstatement, custom POAs, LLC formation, virtual banking, and ongoing account health for Amazon and eBay sellers.',
    url: SITE_URL,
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Ecommotive',
      url: SITE_URL,
      logo: `${SITE_URL}/logoo.png`,
      email: 'support@ecommotive.com',
      telephone: '+923234264200',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+923234264200',
        email: 'support@ecommotive.com',
        contactType: 'customer support',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Ecommotive',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}