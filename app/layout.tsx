import type { Metadata } from 'next'
import { Syne, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-syne',
})
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ladnerwebsystems.com'),
  title: 'Ladner Web Systems | Websites, Lead Capture & Automation',
  description:
    'Websites, lead-capture systems, and practical automations that help local businesses turn more inquiries into customers.',
  openGraph: {
    title: 'Websites that turn interest into customers.',
    description: 'Ladner Web Systems builds websites, lead-capture systems, and practical automations for local businesses.',
    url: '/',
    siteName: 'Ladner Web Systems',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Ladner Web Systems — Websites, Lead Capture, Automation' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Websites that turn interest into customers.',
    description: 'Websites, lead capture, and practical automation for local businesses.',
    images: ['/og.png'],
  },
  icons: {
    icon: '/Ladner_Systems_Logo_favicon_ready.png',
    shortcut: '/Ladner_Systems_Logo_favicon_ready.png',
    apple: '/Ladner_Systems_Logo_favicon_ready.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="font-sans antialiased relative min-h-screen bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
