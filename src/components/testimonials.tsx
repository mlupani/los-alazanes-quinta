import { Reveal } from '@/components/reveal'
import { testimonials } from '@/lib/site'

export function Testimonials () {
  return (
    <section className='bg-cream px-5 py-24 md:px-8 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <Reveal>
          <div className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
            <div>
              <p className='text-xs uppercase tracking-[0.32em] text-sage'>Voces</p>
              <h2 className='mt-3 font-display text-4xl text-olive-deep md:text-5xl'>
                Lo que se vive acá
              </h2>
            </div>
            <p className='text-sm text-muted'>Testimonios de demostración</p>
          </div>
        </Reveal>

        <div className='mt-12 grid gap-6 md:grid-cols-3'>
          {testimonials.map((item, index) => (
            <Reveal key={item.author} delay={index * 0.08}>
              <blockquote className='h-full rounded-[1.6rem] bg-paper p-8'>
                <p className='font-display text-2xl leading-snug text-olive-deep'>
                  “{item.quote}”
                </p>
                <footer className='mt-8 text-sm tracking-wide text-sage'>
                  — {item.author}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
