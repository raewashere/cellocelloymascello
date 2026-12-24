import { AboutContent } from '../core/models/content.models';

/**
 * Fuente de verdad de la sección "Quién soy".
 * Puedes actualizar cualquier párrafo, cita o fotografía aquí sin tocar los componentes.
 */
export const ABOUT_DATA: AboutContent = {
  sectionTitle: 'Quién soy',
  sectionSubtitle: 'Conoce a Lucila García García, fundadora y maestra de Cello, cello y más cello',
  teacherName: 'Lucila García García',
  teacherRole: 'Violonchelista, investigadora y docente · Especialista en método Mago Diapasón',
  quote:
    'Creo profundamente que todas las personas pueden aprender música; solo necesitan un entorno que les dé confianza, paciencia y herramientas adecuadas.',
  quoteAuthor: 'Lucila García García',
  quotePhotoId: 'teacher-2',
  blocks: [
    {
      id: 'presentacion',
      eyebrow: '01 · Presentación',
      title: 'Rigor de concierto con una pedagogía cercana y lúdica',
      photoId: 'teacher-1',
      paragraphs: [
        'Lucila García es una violonchelista, investigadora y docente mexicana originaria de Tlaxcala, con más de 10 años de experiencia acercando la música a niñas, niños, jóvenes, personas adultas y adultas mayores. Su propuesta combina el rigor de una intérprete de concierto con una pedagogía cercana, lúdica y libre de presiones, pensada para que cada estudiante disfrute el proceso desde la primera nota.',
      ],
    },
    {
      id: 'trayectoria',
      eyebrow: '02 · Semblanza artística',
      title: 'Formación y trayectoria artística',
      photoId: 'teacher-4',
      paragraphs: [
        'Se formó en la Facultad de Música de la Universidad Veracruzana y la Facultad de Música de la UNAM, y complementó su preparación internacional en la Academia de Cello Rutesheim 2017, en Alemania.',
        'Se ha presentado en recintos como el Palacio de Bellas Artes y la Sala Nezahualcóyotl, y fue miembro fundador de la Orquesta Sinfónica del Estado de Tlaxcala A.C. Actualmente colabora en el dúo Ometeotl y el cuarteto Navegantes del Tiempo, además de investigar y difundir el repertorio de compositores mexicanos.',
      ],
    },
    {
      id: 'proyecto-educativo',
      eyebrow: '03 · Pedagogía',
      title: 'Enseñanza y proyecto educativo',
      photoId: 'teacher-3',
      paragraphs: [
        'Desde 2014 imparte clases con una convicción clara: nunca es tarde ni demasiado temprano para aprender música. Cuenta con especialización en el método Mago Diapasón para educación musical temprana e iniciación infantil, lo que le permite acompañar a bebés y niños en un entorno afectivo, divertido y estimulante.',
        'Es directora de Cello, cello y más cello, un proyecto educativo con presencia en Tlaxcala y CDMX enfocado en acompañar cada etapa:',
      ],
      bullets: [
        'Iniciación musical temprana (bebés y niñez) con el método Mago Diapasón en Sede Tlaxcala.',
        'Clases de violonchelo en CDMX y Tlaxcala, desde nivel principiante hasta preparación para escuelas profesionales de música.',
        'Clases recreativas para personas adultas y adultas mayores, diseñadas para vivir la música sin comparaciones, a tu propio ritmo y con herramientas claras.',
      ],
    },
  ],
  photos: [
    {
      id: 'teacher-1',
      src: '/images/teacher/lucila-1.webp',
      alt: 'Lucila García García tocando el violonchelo',
      caption: 'Lucila García García · Violonchelo',
      isPlaceholder: false,
    },
    {
      id: 'teacher-2',
      src: '/images/teacher/lucila-2.webp',
      alt: 'Retrato de Lucila García García con su violonchelo',
      caption: 'Violonchelista, investigadora y docente',
      isPlaceholder: false,
    },
    {
      id: 'teacher-3',
      src: '/images/teacher/lucila-3.webp',
      alt: 'Lucila García con su diploma de formación y el títere del método Mago Diapasón',
      caption: 'Especialista en método Mago Diapasón',
      isPlaceholder: false,
    },
    {
      id: 'teacher-4',
      src: '/images/teacher/lucila-4.webp',
      alt: 'Lucila García con su violonchelo antes de una presentación de concierto',
      caption: 'Presentaciones y trayectoria artística',
      isPlaceholder: false,
    },
  ],
};
