import { Reveal } from '@/components/reveal'
import { experiences } from '@/lib/site'

export function Experience () {
  return (
    <section className='relative overflow-hidden bg-cream px-5 py-24 md:px-8 md:py-32'>
      <div className='pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-sage/10 blur-3xl' />
      <div className='mx-auto max-w-6xl'>
        <Reveal>
          <p className='text-xs uppercase tracking-[0.32em] text-sage'>La experiencia</p>
          <h2 className='mt-3 max-w-xl font-display text-4xl text-olive-deep md:text-5xl'>
            Un ritmo más calmo, para estar juntos
          </h2>
        </Reveal>

        <div className='mt-14 grid gap-6 md:grid-cols-3'>
          {experiences.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className='group h-full rounded-[1.6rem] border border-olive/8 bg-paper p-8 shadow-[0_20px_50px_-40px_rgba(42,54,40,0.55)]'>
                <span className='flex h-12 w-12 items-center justify-center rounded-full bg-cream-deep text-2xl'>
                  {item.icon}
                </span>
                <h3 className='mt-8 font-display text-3xl text-olive-deep'>
                  {item.title}
                </h3>
                <p className='mt-3 text-muted leading-relaxed'>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
