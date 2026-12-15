export type Language = 'en' | 'ua';

export type ServiceCategory = 'diagnostics' | 'dental' | 'preventive' | 'rehab';

export interface LocalizedText {
  en: string;
  ua: string;
}

export interface ClinicService {
  id: string;
  category: ServiceCategory;
  name: LocalizedText;
  description: LocalizedText;
  durationMin: number;
  priceUsd: number;
  popular?: boolean;
}

export interface Specialist {
  id: string;
  initials: string;
  accentColor: string;
  name: LocalizedText;
  role: LocalizedText;
  category: ServiceCategory;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  languages: string[];
  nextSlot: string;
  bio: LocalizedText;
}

export interface ReviewItem {
  id: string;
  author: LocalizedText;
  service: LocalizedText;
  rating: number;
  date: string;
  text: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export type BookingStatus = 'New' | 'Confirmed' | 'Completed';

export interface BookingRecord {
  id: string;
  patientName: string;
  phone: string;
  email: string;
  specialistId: string;
  specialistName: string;
  serviceIds: string[];
  serviceNames: string[];
  date: string;
  timeSlot: string;
  subtotalUsd: number;
  discountPercent: number;
  totalUsd: number;
  notes: string;
  status: BookingStatus;
  createdAt: string;
  webhookDelivered: boolean;
}

export interface WebhookLogEntry {
  id: string;
  timestamp: string;
  url: string;
  simulated: boolean;
  status: 'ok' | 'error';
  httpCode: number;
  latencyMs: number;
  event: string;
  payloadSummary: string;
}
