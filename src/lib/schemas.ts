import { z } from 'zod'
import { reasons } from '@/lib/site'

export const inquirySchema = z.object({
  checkIn: z.string().min(1, 'Elegí la fecha de ingreso'),
  checkOut: z.string().min(1, 'Elegí la fecha de salida'),
  guests: z
    .string()
    .min(1, 'Indicá cuántas personas serían')
    .refine((value) => {
      const amount = Number(value)
      return Number.isInteger(amount) && amount >= 1 && amount <= 20
    }, 'En esta demo, la capacidad es de hasta 20 personas'),
  reason: z.string().min(1, 'Contanos el motivo de la reserva')
}).refine((data) => data.checkOut > data.checkIn, {
  message: 'La fecha de salida tiene que ser posterior al ingreso',
  path: ['checkOut']
})

export interface InquiryFormValues {
  checkIn: string
  checkOut: string
  guests: string
  reason: string
}

export const defaultInquiryValues: InquiryFormValues = {
  checkIn: '',
  checkOut: '',
  guests: '',
  reason: reasons[0]
}

export type InquiryField = keyof InquiryFormValues
