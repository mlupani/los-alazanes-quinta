import { Photo } from '@/components/photo'
import { Reveal } from '@/components/reveal'
import { galleryItems } from '@/lib/site'

export function Gallery () {
  const [pool, park, grill, interior, bedroom, dusk] = galleryItems

  return (
    <section id='galeria' className='bg-paper px-5 py-24 md:px-8 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <Reveal>
          <p className='text-xs uppercase tracking-[0.32em] text-sage'>La quinta</p>
          <h2 className='mt-3 max-w-xl font-display text-4xl text-olive-deep md:text-5xl'>
            Un lugar para disfrutar
          </h2>
          <p className='mt-4 max-w-lg text-muted'>
            Todo lo que necesitás para pasar un día, un fin de semana o celebrar una
            ocasión especial.
          </p>
        </Reveal>

        <div className='mt-12 grid gap-4 md:grid-cols-12 md:grid-rows-2'>
          <Reveal className='md:col-span-7 md:row-span-2'>
            <Photo
              src={pool.src}
              alt={pool.alt}
              className='h-[320px] rounded-[1.6rem] md:h-full md:min-h-[540px]'
              sizes='(min-width: 768px) 58vw, 100vw'
            />
            <p className='mt-3 text-sm text-muted'>{pool.title}</p>
          </Reveal>

          <Reveal className='md:col-span-5' delay={0.08}>
            <Photo
              src={park.src}
              alt={park.alt}
              className='h-[240px] rounded-[1.6rem] md:h-[258px]'
              sizes='(min-width: 768px) 42vw, 100vw'
            />
            <p className='mt-3 text-sm text-muted'>{park.title}</p>
          </Reveal>

          <Reveal className='md:col-span-5' delay={0.12}>
            <Photo
              src={grill.src}
              alt={grill.alt}
              className='h-[240px] rounded-[1.6rem] md:h-[258px]'
              sizes='(min-width: 768px) 42vw, 100vw'
            />
            <p className='mt-3 text-sm text-muted'>{grill.title}</p>
          </Reveal>
        </div>

        <div className='mt-4 grid gap-4 md:grid-cols-2'>
          <Reveal delay={0.05}>
            <Photo
              src={interior.src}
              alt={interior.alt}
              className='h-[280px] rounded-[1.6rem] md:h-[340px]'
            />
            <p className='mt-3 text-sm text-muted'>{interior.title}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Photo
              src={bedroom.src}
              alt={bedroom.alt}
              className='h-[280px] rounded-[1.6rem] md:h-[340px]'
            />
            <p className='mt-3 text-sm text-muted'>{bedroom.title}</p>
          </Reveal>
        </div>

        <Reveal className='mt-4' delay={0.08}>
          <Photo
            src={dusk.src}
            alt={dusk.alt}
            className='h-[280px] rounded-[1.6rem] md:h-[420px]'
            sizes='100vw'
          />
          <p className='mt-3 text-sm text-muted'>{dusk.title}</p>
        </Reveal>
      </div>
    </section>
  )
}
