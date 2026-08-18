import type { Metadata } from 'next'
import { Figtree, Fraunces } from 'next/font/google'
import { Providers } from '@/components/providers'
import { site } from '@/lib/site'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['400', '600', '700']
})

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
  weight: ['400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: `${site.name} · Casa quinta en ${site.location}`,
  description: site.subtitle,
  robots: { index: false, follow: false }
}

export default function RootLayout ({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='es-AR'
      className={`${fraunces.variable} ${figtree.variable} h-full scroll-smooth antialiased`}
    >
      <body className='min-h-full bg-paper text-ink'>
        <a
          href='#inicio'
          className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-olive-deep focus:px-4 focus:py-2 focus:text-cream'
        >
          Saltar al contenido
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
