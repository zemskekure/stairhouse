import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
})

const bcOrion = localFont({
  src: [
    {
      path: '../public/fonts/BC Orion Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/BC Orion Italic.otf',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-condensed',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ST AIR HOUSE — Malý dům na kameni',
  description: 'Dům postavený na skále. Schodiště jako páteř. Umění, kámen, dřevo a ticho.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#F7F6F3',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="cs">
      <body className={`${inter.variable} ${bcOrion.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
