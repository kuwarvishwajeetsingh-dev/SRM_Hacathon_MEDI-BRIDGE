import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MediAssist — Your All-in-One Medical Companion',
  description:
    'AI-powered symptom checker, local health services locator, OTC medication guide, common ailments & household remedies, and emergency SOS — all in one beautiful app.',
  keywords: [
    'medical assistant',
    'symptom checker',
    'healthcare locator',
    'OTC medicine guide',
    'AI diagnosis',
    'emergency SOS',
    'health app',
  ],
  authors: [{ name: 'MediAssist' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: '#5BA3A0',
  openGraph: {
    title: 'MediAssist — Your All-in-One Medical Companion',
    description: 'AI symptom checker, nearest hospitals, OTC guides & more.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
