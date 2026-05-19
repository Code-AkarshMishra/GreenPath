import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'The Green Path - AI Pollution Route Navigator',
  description: 'Find the cleanest, healthiest routes. AI-powered least-pollution route intelligence for smarter navigation.',
  keywords: 'route navigation, air quality, pollution, health, GIS, smart city',
  authors: [{ name: 'The Green Path Team' }],
  openGraph: {
    title: 'The Green Path',
    description: 'AI-powered least-pollution route intelligence platform',
    type: 'website',
    url: 'https://thegreenpath.app',
    images: [
      {
        url: 'https://thegreenpath.app/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Green Path',
    description: 'Find the healthiest routes with AI pollution awareness',
    images: ['https://thegreenpath.app/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#050816" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
