
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Imagelink Solutions | Secure Payments & Network Services',
  description:
    'Imagelink Solutions provides secure financial transaction routing, POS and UPI support, networking, IoT connectivity, sound box management, and IT services.',
  generator: 'v0.app',
  icons: {
    icon: '/ils-logo.png',
    apple: '/ils-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#203b67',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className="bg-background"
      data-scroll-behavior="smooth"
    >
      <body
        className={`${jakarta.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
