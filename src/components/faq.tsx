import { Reveal } from '@/components/reveal'
import { faqs } from '@/lib/site'

export function Faq () {
  return (
    <section id='faq' className='bg-paper px-5 py-24 md:px-8 md:py-32'>
      <div className='mx-auto max-w-3xl'>
        <Reveal>
          <p className='text-xs uppercase tracking-[0.32em] text-sage'>Consultas</p>
          <h2 className='mt-3 font-display text-4xl text-olive-deep md:text-5xl'>
            Preguntas frecuentes
          </h2>
        </Reveal>

        <div className='mt-10 divide-y divide-olive/10'>
          {faqs.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.05}>
              <details className='group py-6'>
                <summary className='cursor-pointer list-none font-display text-2xl text-olive-deep'>
                  <span className='flex items-start justify-between gap-6'>
                    {item.question}
                    <span className='mt-1 text-sage transition group-open:rotate-45'>+</span>
                  </span>
                </summary>
                <p className='mt-3 max-w-xl text-muted leading-relaxed'>{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
