import { Availability } from '@/components/availability'
import { ChatWidgetLazy } from '@/components/chat-widget-lazy'
import { Experience } from '@/components/experience'
import { Faq } from '@/components/faq'
import { Features } from '@/components/features'
import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'
import { Gallery } from '@/components/gallery'
import { DemoBanner, Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Occasions } from '@/components/occasions'
import { Testimonials } from '@/components/testimonials'

export default function Home () {
  return (
    <>
      <div className='fixed inset-x-0 top-0 z-40'>
        <DemoBanner />
        <Header />
      </div>
      <main>
        <Hero />
        <Gallery />
        <Experience />
        <Features />
        <Occasions />
        <Availability />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <ChatWidgetLazy />
    </>
  )
}
