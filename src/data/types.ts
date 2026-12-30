export type Language = 'en' | 'km';

export type PageRoute =
  | 'home'
  | 'about'
  | 'leadership'
  | 'departments'
  | 'news'
  | 'events'
  | 'activities'
  | 'publications'
  | 'contact';

export interface LocalizedText {
  en: string;
  km: string;
}

export interface HeroSlide {
  id: string;
  kicker: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  primaryCta: { label: LocalizedText; route: PageRoute };
  secondaryCta: { label: LocalizedText; action: 'services' | 'about' | 'publications' };
  image: string;
  alt: LocalizedText;
}

export interface AnnouncementItem {
  id: string;
  reference: string;
  category: 'notice' | 'directive' | 'regulation' | 'scholarship';
  date: string;
  dateKm: string;
  featured?: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText[];
}

export interface NewsArticle {
  id: string;
  category: 'digital' | 'telecom' | 'postal' | 'cooperation';
  date: string;
  dateKm: string;
  readTime: LocalizedText;
  featured?: boolean;
  image: string;
  imageCaption: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText[];
}

export interface EventItem {
  id: string;
  type: 'summit' | 'workshop' | 'meeting' | 'ceremony';
  day: string;
  month: LocalizedText;
  year: string;
  fullDateIso: string;
  time: string;
  location: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  status: 'upcoming' | 'past';
}

export interface ActivityItem {
  id: string;
  date: string;
  dateKm: string;
  location: LocalizedText;
  image: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface DepartmentItem {
  id: string;
  group: 'general' | 'specialized' | 'affiliated';
  acronym: string;
  icon: 'globe' | 'radio' | 'mail' | 'shield' | 'building' | 'graduation' | 'cpu' | 'scale';
  name: LocalizedText;
  director: LocalizedText;
  description: LocalizedText;
  mandate: LocalizedText[];
  email: string;
  phone: string;
}

export interface DigitalServiceItem {
  id: string;
  domain: 'public' | 'telecom' | 'postal' | 'security';
  title: LocalizedText;
  shortUrl: string;
  description: LocalizedText;
  requirements: LocalizedText[];
  icon: 'verify' | 'domain' | 'radio' | 'mail' | 'shield' | 'award';
}

export interface PublicationItem {
  id: string;
  type: 'law' | 'policy' | 'report' | 'guideline';
  code: string;
  year: string;
  date: string;
  fileSize: string;
  pages: number;
  title: LocalizedText;
  summary: LocalizedText;
}

export interface VideoItem {
  id: string;
  category: LocalizedText;
  duration: string;
  date: string;
  thumbnail: string;
  youtubeId: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface PhotoItem {
  id: string;
  category: 'ceremony' | 'infrastructure' | 'youth' | 'summit';
  date: string;
  image: string;
  title: LocalizedText;
  caption: LocalizedText;
}

export interface LeaderItem {
  id: string;
  tier: 'minister' | 'secretary' | 'undersecretary' | 'director';
  name: LocalizedText;
  role: LocalizedText;
  portfolio: LocalizedText;
  image?: string;
}

export interface StatItem {
  id: string;
  value: string;
  unit: LocalizedText;
  label: LocalizedText;
  context: LocalizedText;
}
