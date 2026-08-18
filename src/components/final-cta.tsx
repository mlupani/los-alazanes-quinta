import Image from 'next/image'
import { Button } from '@/components/button'
import { images } from '@/lib/site'

export function FinalCta () {
  return (
    <section className='relative overflow-hidden px-5 py-28 md:px-8 md:py-36'>
      <Image
        src={images.park.src}
        alt={images.park.alt}
        fill
        sizes='100vw'
        className='object-cover'
      />
      <div className='absolute inset-0 bg-olive-deep/72' />
      <div className='relative mx-auto max-w-3xl text-center text-cream'>
        <h2 className='font-display text-4xl leading-tight md:text-6xl'>
          ¿Buscás un lugar para tu próximo encuentro?
        </h2>
        <p className='mx-auto mt-5 max-w-lg text-cream/85'>
          Consultá disponibilidad y recibí toda la información por WhatsApp.
        </p>
        <div className='mt-8'>
          <Button href='#disponibilidad' className='!text-white'>
            Consultar disponibilidad
          </Button>
        </div>
      </div>
    </section>
  )
}
