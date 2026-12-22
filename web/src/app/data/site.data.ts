import { SiteConfig } from '../core/models/content.models';

export const WHATSAPP_BASE = 'https://wa.me/525561135670';

export function buildWhatsappUrl(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const SITE_DATA: SiteConfig = {
  brandName: 'Cello, cello y más cello',
  tagline: 'Escuela de violonchelo y educación musical temprana',
  teacherName: 'Lucila García García',
  domain: 'https://cellocelloymascello.com',
  whatsappNumber: '+52 55 6113 5670',
  whatsappBaseUrl: WHATSAPP_BASE,
  defaultWhatsappText:
    '¡Hola Lucila! Me gustaría recibir información sobre las clases de violonchelo o Mago Diapasón.',
  logoFullWhite: '/brand/completo_blanco.png',
  logoMarkWhite: '/brand/cello_blanco.png',
  navItems: [
    { id: 'inicio', label: 'Inicio', href: '#inicio' },
    { id: 'quien-soy', label: 'Quién soy', href: '#quien-soy' },
    { id: 'mago-diapason', label: 'Mago Diapasón', href: '#mago-diapason' },
    { id: 'galeria', label: 'Galería', href: '#galeria' },
    { id: 'faq', label: 'Preguntas', href: '#faq' },
    { id: 'ubicacion', label: 'Ubicación', href: '#ubicacion' },
    { id: 'contacto', label: 'Contacto', href: '#contacto' },
  ],
  socialLinks: [
    {
      id: 'ig-cello',
      platform: 'instagram',
      label: 'Instagram Violonchelo',
      handle: '@cello_cello_y_mas_cello',
      url: 'https://www.instagram.com/cello_cello_y_mas_cello/',
      description: 'Clases, recitales, consejos de estudio y vida musical con el violonchelo.',
    },
    {
      id: 'ig-mago',
      platform: 'instagram',
      label: 'Instagram Mago Diapasón',
      handle: '@cello_cello_y_mago_diapason',
      url: 'https://www.instagram.com/cello_cello_y_mago_diapason/',
      description: 'Actividades lúdicas, estimulación temprana y música para bebés y peques.',
    },
  ],
  heroHighlights: [
    {
      icon: 'cello',
      title: 'Violonchelo para todas las edades',
      subtitle: 'Iniciación, nivel profesional y clases recreativas para adultos y adultos mayores.',
    },
    {
      icon: 'music',
      title: 'Método Mago Diapasón',
      subtitle: 'Estimulación musical desde 1 año y lectura de partituras a partir de los 3 años.',
    },
    {
      icon: 'map',
      title: 'CDMX (Narvarte) y Tlaxcala',
      subtitle: 'Dos sedes presenciales pensadas para aprender en un ambiente cálido y seguro.',
    },
  ],
  programs: [
    {
      id: 'violonchelo-infantil-juvenil',
      badge: 'Violonchelo',
      title: 'Iniciación y Formación en Violonchelo',
      ageRange: 'Niñas, niños y jóvenes',
      description:
        'Acompañamiento paso a paso desde el primer contacto con el instrumento hasta la preparación sólida para escuelas profesionales de música.',
      points: [
        'Técnica saludable, postura y afinación desde el inicio',
        'Repertorio progresivo adaptado a los intereses del alumno',
        'Preparación para audiciones y escuelas profesionales',
      ],
      whatsappText:
        '¡Hola Lucila! Quiero información sobre las clases de violonchelo para niñas, niños o jóvenes.',
      theme: 'navy',
    },
    {
      id: 'violonchelo-adultos',
      badge: 'Recreativo',
      title: 'Violonchelo para Adultos y Adultos Mayores',
      ageRange: 'Sin límite de edad',
      description:
        'Nunca es tarde para cumplir el sueño de tocar violonchelo. Clases cálidas, pacientes y totalmente libres de presiones o comparaciones.',
      points: [
        'No necesitas experiencia musical previa',
        'Ritmo personalizado enfocado en el disfrute',
        'Desarrollo de memoria, coordinación y bienestar emocional',
      ],
      whatsappText:
        '¡Hola Lucila! Me interesan las clases recreativas de violonchelo para personas adultas.',
      theme: 'sage',
    },
    {
      id: 'mago-diapason-card',
      badge: 'Educación Temprana',
      title: 'Método Mago Diapasón',
      ageRange: 'Desde 1 año de edad',
      description:
        'Educación musical temprana creada por Paqui Castro que despierta el oído musical y enseña a leer partituras mediante cuentos y juego.',
      points: [
        'Desde 1 año: estimulación musical y desarrollo del oído',
        'Desde 3 años: lectura real de partituras jugando',
        'Acompañamiento cercano para familias primerizas',
      ],
      whatsappText:
        '¡Hola Lucila! Quiero informes sobre las clases de Mago Diapasón para mi peque.',
      theme: 'diapason',
    },
  ],
};
