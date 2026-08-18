import { site } from '@/lib/site'

export interface AgentReply {
  text: string
  suggestWhatsApp: boolean
}

function normalize (value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function includesAny (haystack: string, needles: string[]) {
  return needles.some((needle) => haystack.includes(needle))
}

export function getAgentReply (input: string): AgentReply {
  const question = normalize(input)

  if (includesAny(question, ['cuantas', 'personas', 'capacidad', 'entran', 'cabemos', 'ocupacion'])) {
    return {
      text: `La quinta tiene capacidad para hasta ${site.capacity} personas en esta demo. Si me decís cuántas serían y qué fecha estás buscando, puedo orientarte con la consulta.`,
      suggestWhatsApp: true
    }
  }

  if (includesAny(question, ['incluye', 'servicios', 'tiene', 'quincho', 'parrilla', 'wifi', 'estacionamiento'])) {
    return {
      text: 'En esta demo, la quinta incluye pileta, parque privado, quincho con parrilla, cocina equipada, WiFi, estacionamiento y aire acondicionado. Después se reemplaza por los servicios reales.',
      suggestWhatsApp: false
    }
  }

  if (includesAny(question, ['cumple', 'celebr', 'evento', 'reunion', 'fiesta'])) {
    return {
      text: 'Sí, la quinta está pensada también para celebraciones y reuniones privadas. Para eventos, lo ideal es consultar disponibilidad y condiciones por WhatsApp.',
      suggestWhatsApp: true
    }
  }

  if (includesAny(question, ['cuesta', 'precio', 'tarifa', 'valor', 'cotiz'])) {
    return {
      text: 'En esta demo no mostramos tarifas reales. El valor depende de la fecha, la cantidad de personas y el tipo de uso. Si querés, te derivo a WhatsApp para hacer la consulta.',
      suggestWhatsApp: true
    }
  }

  if (includesAny(question, ['disponible', 'disponibilidad', 'sabado', 'domingo', 'finde', 'fin de semana', 'fecha', 'reserv'])) {
    return {
      text: '¡Claro! Para confirmar disponibilidad necesito la fecha exacta y la cantidad de personas. Si querés, puedo derivarte a WhatsApp para que te respondan.',
      suggestWhatsApp: true
    }
  }

  if (includesAny(question, ['donde', 'ubicacion', 'queda', 'zona', 'direccion'])) {
    return {
      text: `La demo está pensada para una casa quinta en ${site.location}. La ubicación real y cómo llegar se cargan cuando se personaliza el sitio.`,
      suggestWhatsApp: false
    }
  }

  if (includesAny(question, ['pileta', 'piscina', 'parque', 'jardin'])) {
    return {
      text: 'Sí: hay pileta, parque privado y espacios exteriores para disfrutar el día. Es uno de los fuertes del lugar en esta propuesta.',
      suggestWhatsApp: false
    }
  }

  if (includesAny(question, ['hola', 'buenas', 'buen dia', 'hey'])) {
    return {
      text: `¡Hola! Soy el asistente de ${site.name}. Preguntame por capacidad, servicios, eventos o disponibilidad y te oriento.`,
      suggestWhatsApp: false
    }
  }

  return {
    text: 'Puedo ayudarte con capacidad, servicios, celebraciones y disponibilidad. Si ya tenés fecha y cantidad de personas, lo más rápido es consultar por WhatsApp.',
    suggestWhatsApp: true
  }
}
