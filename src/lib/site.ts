export const site = {
  name: 'Quinta Los Alazanes',
  shortName: 'Los Alazanes',
  subtitle: 'Un lugar para disfrutar, celebrar y desconectar.',
  location: 'Buenos Aires',
  capacity: 20,
  whatsappNumber: '5491144084862',
  instagramUrl: 'https://instagram.com/',
  demoNotice: 'Demo comercial · fotos y datos de demostración'
} as const

export const images = {
  hero: {
    src: '/243793159.jpg',
    alt: 'Pileta, parque y palmeras de Quinta Los Alazanes'
  },
  pool: {
    src: '/243611827.jpg',
    alt: 'Piscina con reposeras y jardín privado'
  },
  park: {
    src: '/229960843.jpg',
    alt: 'Parque arbolado con quincho de paja'
  },
  grill: {
    src: '/229960845.jpg',
    alt: 'Parrilla de ladrillo y horno de barro'
  },
  interior: {
    src: '/243611811.jpg',
    alt: 'Cocina equipada de la quinta'
  },
  bedroom: {
    src: '/243611818.jpg',
    alt: 'Dormitorio de la casa'
  },
  dusk: {
    src: '/229960827.jpg',
    alt: 'Pileta iluminada de noche'
  },
  weekend: {
    src: '/243611806.jpg',
    alt: 'Hamaca y pileta para un fin de semana de descanso'
  },
  birthday: {
    src: '/243793161.jpg',
    alt: 'Pileta y quincho para celebrar'
  },
  family: {
    src: '/243793151.jpg',
    alt: 'Casa, pileta y parque para una reunión familiar'
  },
  event: {
    src: '/243611802.jpg',
    alt: 'Vista general de la quinta para un evento privado'
  }
} as const

export const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#galeria', label: 'La quinta' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#faq', label: 'Preguntas frecuentes' },
  { href: '#disponibilidad', label: 'Contacto' }
] as const

export const heroHighlights = [
  { icon: '👥', label: `Hasta ${site.capacity} personas` },
  { icon: '🏊', label: 'Piscina' },
  { icon: '🔥', label: 'Quincho y parrilla' },
  { icon: '🌳', label: 'Parque privado' }
] as const

export const galleryItems = [
  { ...images.pool, title: 'Piscina' },
  { ...images.park, title: 'Parque' },
  { ...images.grill, title: 'Quincho y parrilla' },
  { ...images.interior, title: 'Interior' },
  { ...images.bedroom, title: 'Dormitorio' },
  { ...images.dusk, title: 'Atardecer' }
] as const

export const experiences = [
  {
    icon: '🌿',
    title: 'Descansá',
    text: 'Un espacio privado para desconectar de la rutina.'
  },
  {
    icon: '🎉',
    title: 'Celebrá',
    text: 'Perfecta para cumpleaños, reuniones y momentos especiales.'
  },
  {
    icon: '🏊',
    title: 'Disfrutá',
    text: 'Piscina, parque y espacios exteriores para aprovechar el día.'
  }
] as const

export const features = [
  { id: 'pool', label: 'Piscina' },
  { id: 'quincho', label: 'Quincho' },
  { id: 'grill', label: 'Parrilla' },
  { id: 'park', label: 'Parque' },
  { id: 'kitchen', label: 'Cocina equipada' },
  { id: 'baths', label: 'Baños' },
  { id: 'wifi', label: 'WiFi' },
  { id: 'parking', label: 'Estacionamiento' },
  { id: 'ac', label: 'Aire acondicionado' }
] as const

export const occasions = [
  { id: 'weekend', title: 'Fin de semana', image: images.weekend, reason: 'Fin de semana' },
  { id: 'birthday', title: 'Cumpleaños', image: images.birthday, reason: 'Cumpleaños' },
  { id: 'family', title: 'Reunión familiar', image: images.family, reason: 'Reunión familiar' },
  { id: 'event', title: 'Evento privado', image: images.event, reason: 'Evento privado' }
] as const

export const reasons = [
  'Fin de semana',
  'Cumpleaños',
  'Reunión familiar',
  'Evento privado',
  'Otro'
] as const

export const testimonials = [
  {
    quote: 'Pasamos un fin de semana espectacular. El lugar es hermoso y súper cómodo.',
    author: 'Martín'
  },
  {
    quote: 'Fuimos a festejar un cumpleaños y todos quedaron encantados.',
    author: 'Laura'
  },
  {
    quote: 'El parque y la pileta son increíbles. Volveríamos sin dudas.',
    author: 'Sofía'
  }
] as const

export const faqs = [
  {
    question: '¿Cuántas personas pueden ir?',
    answer: `En esta demo, la quinta tiene capacidad para hasta ${site.capacity} personas. El dato real se personaliza según cada quinta.`
  },
  {
    question: '¿Qué incluye el lugar?',
    answer: 'Pileta, parque privado, quincho con parrilla, cocina, WiFi, estacionamiento y aire acondicionado. Los servicios definitivos se cargan con la información real.'
  },
  {
    question: '¿Se puede hacer un cumpleaños o evento?',
    answer: 'Sí. El espacio está pensado para celebraciones y reuniones privadas. Para eventos, lo ideal es consultar disponibilidad y condiciones por WhatsApp.'
  },
  {
    question: '¿Cómo se consulta la disponibilidad?',
    answer: 'Completá el formulario con fechas y cantidad de personas. Te respondemos por WhatsApp con la información de la consulta.'
  }
] as const

export const quickQuestions = [
  '¿Cuántas personas pueden ir?',
  '¿Qué incluye la quinta?',
  '¿Se puede hacer un cumpleaños?',
  '¿Cuánto cuesta?',
  '¿Está disponible este fin de semana?'
] as const
