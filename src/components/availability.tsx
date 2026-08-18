'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/components/button'
import { Photo } from '@/components/photo'
import { Reveal } from '@/components/reveal'
import { IconWhatsApp } from '@/components/icons'
import { images, reasons } from '@/lib/site'
import { defaultInquiryValues, inquirySchema, type InquiryFormValues } from '@/lib/schemas'
import { buildInquiryMessage, openWhatsApp } from '@/lib/whatsapp'
import { useInquiryPrefillStore } from '@/store/inquiry-store'

export function Availability () {
  const prefilledReason = useInquiryPrefillStore((state) => state.reason)
  const setReason = useInquiryPrefillStore((state) => state.setReason)
  const [values, setValues] = useState<InquiryFormValues>(defaultInquiryValues)
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormValues, string>>>({})

  const reason = prefilledReason || values.reason

  function updateField (field: keyof InquiryFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function handleSubmit (event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const payload = { ...values, reason }
    const result = inquirySchema.safeParse(payload)

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof InquiryFormValues, string>> = {}
      for (const issue of result.error.issues) {
        const path = issue.path[0]
        if (typeof path === 'string' && !fieldErrors[path as keyof InquiryFormValues]) {
          fieldErrors[path as keyof InquiryFormValues] = issue.message
        }
      }
      setErrors(fieldErrors)
      return
    }

    openWhatsApp(buildInquiryMessage(result.data))
  }

  return (
    <section id='disponibilidad' className='bg-paper px-5 py-24 md:px-8 md:py-32'>
      <div className='mx-auto grid max-w-6xl items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]'>
        <Reveal>
          <div className='relative h-full overflow-hidden rounded-[1.8rem]'>
            <Photo
              src={images.dusk.src}
              alt={images.dusk.alt}
              className='min-h-[420px] h-full'
              sizes='(min-width: 1024px) 50vw, 100vw'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent' />
            <div className='absolute inset-x-0 bottom-0 p-8 text-cream md:p-10'>
              <p className='text-xs uppercase tracking-[0.28em] text-cream/70'>Disponibilidad</p>
              <h2 className='mt-3 font-display text-4xl leading-tight md:text-5xl'>
                ¿Querés saber si está disponible?
              </h2>
              <p className='mt-4 max-w-md text-cream/85'>
                Decinos qué fecha estás buscando y cuántas personas serían. Te
                respondemos por WhatsApp.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className='flex h-full flex-col rounded-[1.8rem] border border-olive/10 bg-cream p-6 shadow-[0_24px_60px_-48px_rgba(42,54,40,0.7)] md:p-8'
          >
            <p className='text-sm text-muted'>
              Formulario de consulta · no confirma una reserva
            </p>

            <label className='mt-6 block text-sm text-olive-deep'>
              Fecha de ingreso
              <input
                type='date'
                value={values.checkIn}
                onChange={(event) => updateField('checkIn', event.target.value)}
                className='mt-2 w-full rounded-2xl border border-olive/10 bg-paper px-4 py-3 text-ink outline-none transition focus:border-olive'
              />
              {errors.checkIn ? <FieldError message={errors.checkIn} /> : null}
            </label>

            <label className='mt-4 block text-sm text-olive-deep'>
              Fecha de salida
              <input
                type='date'
                value={values.checkOut}
                onChange={(event) => updateField('checkOut', event.target.value)}
                className='mt-2 w-full rounded-2xl border border-olive/10 bg-paper px-4 py-3 text-ink outline-none transition focus:border-olive'
              />
              {errors.checkOut ? <FieldError message={errors.checkOut} /> : null}
            </label>

            <label className='mt-4 block text-sm text-olive-deep'>
              Cantidad de personas
              <input
                type='number'
                min={1}
                max={20}
                placeholder='Hasta 20 en esta demo'
                value={values.guests}
                onChange={(event) => updateField('guests', event.target.value)}
                className='mt-2 w-full rounded-2xl border border-olive/10 bg-paper px-4 py-3 text-ink outline-none transition focus:border-olive'
              />
              {errors.guests ? <FieldError message={errors.guests} /> : null}
            </label>

            <label className='mt-4 block text-sm text-olive-deep'>
              Motivo de la reserva
              <select
                value={reason}
                onChange={(event) => {
                  setReason(event.target.value)
                  updateField('reason', event.target.value)
                }}
                className='mt-2 w-full rounded-2xl border border-olive/10 bg-paper px-4 py-3 text-ink outline-none transition focus:border-olive'
              >
                {reasons.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.reason ? <FieldError message={errors.reason} /> : null}
            </label>

            <Button type='submit' className='mt-8 w-full'>
              <IconWhatsApp className='h-4 w-4' />
              Consultar por WhatsApp
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function FieldError ({ message }: { message: string }) {
  return <span className='mt-1 block text-xs text-clay'>{message}</span>
}
