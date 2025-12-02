import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AiChatFloat } from '@/components/AiChatFloat'

export const metadata: Metadata = {
  title: {
    default: 'Psycored - Reducción de Daños y Cuidado Colectivo',
    template: '%s | Psycored',
  },
  description: 'Información sobre drogas psicoactivas, fitoterapia, foro, chat, cursos, música, videos, biblioteca, activismo y tripsitting.',
  manifest: '/manifest.json',
  keywords: ['reducción de daños', 'psicodelia', 'drogas', 'salud mental', 'fitoterapia', 'tripsitting'],
  authors: [{ name: 'Psycored' }],
  openGraph: {
    title: 'Psycored - Reducción de Daños',
    description: 'Información basada en evidencia sobre sustancias psicoactivas y reducción de daños.',
    url: 'https://psycored.com',
    siteName: 'Psycored',
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Psycored',
    description: 'Reducción de Daños y Cuidado Colectivo',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#7C3AED',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="icon" href="/icons/icon-32.png" sizes="32x32" />
        <link rel="icon" href="/icons/icon-192.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="bg-gray-950 text-gray-100 antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <AiChatFloat />
      </body>
    </html>
  )
}
