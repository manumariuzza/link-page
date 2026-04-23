import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import './globals.css'
import SecurityProvider from '@/components/SecurityProvider'
import { STORE } from '@/config/store'

/* ── Google Fonts via next/font — zero layout shift, self-hosted ── */
const bebasNeue = Bebas_Neue({
  weight:   '400',
  subsets:  ['latin'],
  variable: '--font-bebas',
  display:  'swap',
})

const dmSans = DM_Sans({
  subsets:  ['latin'],
  variable: '--font-dm-sans',
  display:  'swap',
})

/* ── SEO & Social metadata ── */
export const metadata: Metadata = {
  title:       `${STORE.name} — ${STORE.tagline}`,
  description: `${STORE.name} · ${STORE.tagline} en Pinamar, Buenos Aires, Argentina`,
  robots:      { index: true, follow: true },
  openGraph: {
    title:       STORE.name,
    description: `${STORE.tagline} — Pinamar, Buenos Aires`,
    type:        'website',
    locale:      'es_AR',
  },
  twitter: {
    card:  'summary',
    title: STORE.name,
  },
}

export const viewport: Viewport = {
  themeColor:   '#0c0c0c',
  width:        'device-width',
  initialScale: 1,
}

/* ── Root Layout ── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es-AR"
      className={`${bebasNeue.variable} ${dmSans.variable}`}
    >
      <body className="font-body antialiased">
        {/* senior-security: mounts client-side protections after hydration */}
        <SecurityProvider />
        {children}
      </body>
    </html>
  )
}
