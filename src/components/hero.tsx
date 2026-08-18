import Image from 'next/image'
import { Button } from '@/components/button'
import { heroHighlights, images, site } from '@/lib/site'

export function Hero () {
  return (
    <section id='inicio' className='relative min-h-[100svh] overflow-hidden'>
      <Image
        src={images.hero.src}
        alt={images.hero.alt}
        fill
        priority
        sizes='100vw'
        className='object-cover'
      />
      <div className='hero-veil absolute inset-0' />

      <div className='hero-copy relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-36 md:px-8 md:pb-24'>
        <p className='mb-5 max-w-md font-sans text-xs font-semibold uppercase tracking-[0.32em] text-cream'>
          {site.shortName} · {site.location}
        </p>
        <h1 className='max-w-3xl font-display text-[3.15rem] font-bold leading-[0.95] text-cream sm:text-6xl md:text-7xl lg:text-[5.2rem]'>
          Tu próximo fin de semana empieza acá
        </h1>
        <p className='mt-6 max-w-xl text-base font-medium leading-relaxed text-cream md:text-lg'>
          Disfrutá una quinta privada con pileta, parque y quincho, ideal para
          escapadas, reuniones y celebraciones.
        </p>

        <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
          <Button href='#disponibilidad' className='bg-cream text-olive-deep hover:bg-paper'>
            Consultar disponibilidad
          </Button>
          <Button href='#galeria' variant='light'>
            Ver la quinta
          </Button>
        </div>

        <ul className='mt-12 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-6'>
          {heroHighlights.map((item) => (
            <li
              key={item.label}
              className='flex min-w-0 items-center gap-2.5 rounded-full border border-cream/20 bg-ink/20 px-3 py-2 text-sm text-cream backdrop-blur-md sm:px-4'
            >
              <span aria-hidden='true'>{item.icon}</span>
              <span className='min-w-0 leading-snug'>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
