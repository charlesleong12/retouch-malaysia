import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'reTOUCH Malaysia | Premium Electrical Accessories',
  description:
    'Premium switch sockets, power track systems, door chimes, and smart home electrical accessories designed for safety, style, and everyday reliability. Made for the modern Malaysian home.',
  openGraph: {
    title: 'reTOUCH Malaysia | Premium Electrical Accessories',
    description:
      'Premium Look. Safer Design. Affordable for Every Modern Home. Shop switch sockets, power tracks, door chimes, and smart accessories.',
    locale: 'en_MY',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-MY" className={`${geist.variable} scroll-smooth`}>
      <body className="bg-brand-offwhite text-brand-black font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
