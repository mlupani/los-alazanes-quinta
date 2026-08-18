'use client'

import { Photo } from '@/components/photo'
import { Reveal } from '@/components/reveal'
import { occasions } from '@/lib/site'
import { useInquiryPrefillStore } from '@/store/inquiry-store'

export function Occasions () {
  const setReason = useInquiryPrefillStore((state) => state.setReason)

  return (
    <section className='bg-cream px-5 py-24 md:px-8 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <Reveal>
          <p className='text-xs uppercase tracking-[0.32em] text-sage'>Ocasiones</p>
          <h2 className='mt-3 font-display text-4xl text-olive-deep md:text-5xl'>
            ¿Para qué ocasión?
          </h2>
        </Reveal>

        <div className='mt-12 grid gap-4 sm:grid-cols-2'>
          {occasions.map((occasion, index) => (
            <Reveal key={occasion.id} delay={index * 0.06}>
              <a
                href='#disponibilidad'
                onClick={() => setReason(occasion.reason)}
                className='group relative block overflow-hidden rounded-[1.6rem]'
              >
                <Photo
                  src={occasion.image.src}
                  alt={occasion.image.alt}
                  className='h-[260px] md:h-[320px]'
                  imageClassName='transition duration-700 group-hover:scale-105'
                  sizes='(min-width: 768px) 50vw, 100vw'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent' />
                <div className='absolute inset-x-0 bottom-0 p-6'>
                  <h3 className='font-display text-3xl text-cream'>{occasion.title}</h3>
                  <p className='mt-2 text-sm text-cream/80 opacity-0 transition group-hover:opacity-100'>
                    Consultar disponibilidad
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
