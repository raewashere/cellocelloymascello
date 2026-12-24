export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: string;
  platform: 'whatsapp' | 'instagram' | 'facebook' | 'web';
  label: string;
  handle: string;
  url: string;
  description: string;
}

export interface HeroHighlight {
  icon: 'cello' | 'music' | 'map' | 'heart';
  title: string;
  subtitle: string;
}

export interface ProgramItem {
  id: string;
  badge: string;
  title: string;
  ageRange: string;
  description: string;
  points: string[];
  whatsappText: string;
  theme: 'navy' | 'sage' | 'diapason';
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  teacherName: string;
  domain: string;
  whatsappNumber: string;
  whatsappBaseUrl: string;
  defaultWhatsappText: string;
  logoFullWhite: string;
  logoMarkWhite: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
  heroHighlights: HeroHighlight[];
  programs: ProgramItem[];
}

export interface AboutBlock {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  photoId?: string;
}

export interface TeacherPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  isPlaceholder?: boolean;
}

export interface AboutContent {
  sectionTitle: string;
  sectionSubtitle: string;
  teacherName: string;
  teacherRole: string;
  quote: string;
  quoteAuthor: string;
  quotePhotoId?: string;
  blocks: AboutBlock[];
  photos: TeacherPhoto[];
}

export interface MagoStage {
  age: string;
  title: string;
  description: string;
}

export interface MagoDiapasonContent {
  badge: string;
  title: string;
  subtitle: string;
  intro: string;
  creatorNote: string;
  stages: MagoStage[];
  benefits: string[];
  methodUrl: string;
  teacherProfileUrl: string;
  whatsappText: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  thumbSrc: string;
  alt: string;
  caption: string;
  category: 'Violonchelo' | 'Mago Diapasón' | 'Recitales' | 'Clases';
  width: number;
  height: number;
  isPlaceholder?: boolean;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  category: 'alumnos' | 'maestra';
  isPlaceholder?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CampusLocation {
  id: 'tlaxcala' | 'cdmx';
  name: string;
  city: string;
  zone: string;
  description: string;
  programsAvailable: string[];
  mapsUrl: string;
  whatsappText: string;
}
