import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/navigation/Navigation'
import Footer from '@/components/footer/Footer'

export const metadata: Metadata = {
  title: 'Compass Nepal - Your Himalayan Adventure Guide',
  description: 'Discover Nepal with expert guides. Trek the Himalayas, immerse in culture, and create unforgettable memories.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  )
}
