import { CampusLocation } from '../core/models/content.models';

export const LOCATIONS_DATA: CampusLocation[] = [
  {
    id: 'cdmx',
    name: 'Sede CDMX',
    city: 'Ciudad de México',
    zone: 'Cercanías de la colonia Narvarte',
    description:
      'Espacio cálido y bien conectado en la zona Narvarte, dedicado exclusivamente a clases de violonchelo para niñas, niños, jóvenes y personas adultas de la Ciudad de México.',
    programsAvailable: [
      'Solo clases de Violonchelo (iniciación, profesional y adultos)',
    ],
    mapsUrl: 'https://maps.app.goo.gl/FJjetqJv7r1UAxfC6',
    whatsappText:
      '¡Hola Lucila! Quiero informes y horarios de clases de violonchelo para la Sede CDMX (zona Narvarte).',
  },
  {
    id: 'tlaxcala',
    name: 'Sede Tlaxcala',
    city: 'Tlaxcala, Tlaxcala',
    zone: 'Tlaxcala Centro / Zona accesible',
    description:
      'Salón diseñado para disfrutar la música con tranquilidad y cercanía, donde impartimos ambos programas: clases de violonchelo y educación musical temprana (Mago Diapasón).',
    programsAvailable: [
      'Clases de Violonchelo (iniciación, profesional y adultos)',
      'Educación musical temprana (Método Mago Diapasón)',
    ],
    mapsUrl: 'https://maps.google.com/?cid=11578147712096132568',
    whatsappText:
      '¡Hola Lucila! Quiero informes y horarios para la Sede Tlaxcala.',
  },
];
