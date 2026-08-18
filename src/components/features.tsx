import { featureIcons } from '@/components/icons'
import { Reveal } from '@/components/reveal'
import { features } from '@/lib/site'

export function Features () {
  return (
    <section id='servicios' className='bg-paper px-5 py-24 md:px-8 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <Reveal>
          <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
            <div>
              <p className='text-xs uppercase tracking-[0.32em] text-sage'>Servicios</p>
              <h2 className='mt-3 font-display text-4xl text-olive-deep md:text-5xl'>
                Todo preparado para disfrutar
              </h2>
            </div>
            <p className='max-w-sm rounded-2xl border border-dashed border-olive/20 bg-cream px-4 py-3 text-sm text-muted'>
              Datos de demostración. Después se reemplazan por los servicios reales de la quinta.
            </p>
          </div>
        </Reveal>

        <ul className='mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-3'>
          {features.map((feature, index) => {
            const Icon = featureIcons[feature.id]
            return (
              <Reveal key={feature.id} className='min-w-0' delay={index * 0.04}>
                <li className='flex min-w-0 items-center gap-3 rounded-[1.35rem] border border-olive/8 bg-cream px-3 py-4 sm:gap-4 sm:px-4 sm:py-5'>
                  <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper text-olive'>
                    <Icon className='h-5 w-5' />
                  </span>
                  <span className='min-w-0'>
                    <span className='block leading-snug wrap-break-word text-olive-deep'>{feature.label}</span>
                    <span className='text-[11px] uppercase tracking-[0.18em] text-sage'>
                      Demo
                    </span>
                  </span>
                </li>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
