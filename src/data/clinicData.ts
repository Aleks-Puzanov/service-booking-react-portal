import type {
  BookingRecord,
  ClinicService,
  FaqItem,
  ReviewItem,
  Specialist,
} from '../types/clinic';

export const INITIAL_SERVICES: ClinicService[] = [
  {
    id: 'srv-cardio-checkup',
    category: 'diagnostics',
    name: {
      en: 'Comprehensive Cardiac & ECG Diagnostics',
      ua: 'Комплексна кардіодіагностика та ЕКГ',
    },
    description: {
      en: '12-lead ECG, echocardiogram, lipid panel review, and 45-minute cardiologist consultation.',
      ua: '12-канальна ЕКГ, УЗД серця, аналіз ліпідного профілю та консультація кардіолога 45 хв.',
    },
    durationMin: 60,
    priceUsd: 165,
    popular: true,
  },
  {
    id: 'srv-mri-consult',
    category: 'diagnostics',
    name: {
      en: 'High-Resolution Ultrasound & Vascular Doppler',
      ua: 'Експертне УЗД та доплерографія судин',
    },
    description: {
      en: 'Full soft-tissue and vascular blood flow assessment with digital DICOM report.',
      ua: 'Повна оцінка судинного кровотоку та внутрішніх органів із цифровим висновком.',
    },
    durationMin: 40,
    priceUsd: 110,
  },
  {
    id: 'srv-dental-airflow',
    category: 'dental',
    name: {
      en: 'Swiss Guided Biofilm & AirFlow Hygiene',
      ua: 'Швейцарська професійна гігієна AirFlow GBT',
    },
    description: {
      en: 'Painless ultrasonic cleaning, enamel remineralization, and digital 3D intraoral scan.',
      ua: 'Безболісне очищення за протоколом GBT, ремінералізація емалі та 3D-сканування.',
    },
    durationMin: 50,
    priceUsd: 135,
    popular: true,
  },
  {
    id: 'srv-dental-veneer',
    category: 'dental',
    name: {
      en: 'Digital Smile Design & Ceramic Restoration',
      ua: 'Цифровий дизайн усмішки та керамічна реставрація',
    },
    description: {
      en: '3D prosthetic modeling, shade matching, and precision ceramic inlay or veneer prep.',
      ua: '3D-моделювання форми зубів, точний підбір відтінку та мікроінвазивна кераміка.',
    },
    durationMin: 75,
    priceUsd: 390,
  },
  {
    id: 'srv-exec-checkup',
    category: 'preventive',
    name: {
      en: 'Executive Longevity Blood & Hormone Panel',
      ua: 'Преміум чекап крові та гормонального балансу',
    },
    description: {
      en: '42 biomarkers including thyroid, metabolic health, micronutrients, and action plan.',
      ua: '42 біомаркери (щитоподібна залоза, метаболізм, вітаміни) та персональний план лікаря.',
    },
    durationMin: 45,
    priceUsd: 240,
    popular: true,
  },
  {
    id: 'srv-immunology',
    category: 'preventive',
    name: {
      en: 'Preventive Family Medicine Annual Review',
      ua: 'Щорічний профілактичний огляд сімейного лікаря',
    },
    description: {
      en: 'Full physical exam, vaccination audit, and personalized preventive screening roadmap.',
      ua: 'Повний фізикальний огляд, аудит щеплень та персональний календар скринінгів.',
    },
    durationMin: 40,
    priceUsd: 95,
  },
  {
    id: 'srv-physio-spine',
    category: 'rehab',
    name: {
      en: 'Orthopedic Spine & Posture Rehabilitation',
      ua: 'Ортопедична реабілітація спини та постави',
    },
    description: {
      en: 'Biomechanical assessment, manual therapy, and targeted neuromuscular recovery.',
      ua: 'Біомеханічна оцінка, мануальна терапія та індивідуальна кінезіопрограма.',
    },
    durationMin: 55,
    priceUsd: 120,
  },
  {
    id: 'srv-sports-recovery',
    category: 'rehab',
    name: {
      en: 'Sports Injury & Joint Mobility Protocol',
      ua: 'Протокол відновлення суглобів після навантажень',
    },
    description: {
      en: 'Ultrasound-guided recovery plan combining shockwave therapy and mobility drills.',
      ua: 'Комплексне відновлення звʼязок і суглобів із ударно-хвильовою терапією.',
    },
    durationMin: 50,
    priceUsd: 145,
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    id: 'doc-kovalenko',
    initials: 'OK',
    accentColor: 'from-teal-600 to-emerald-500',
    name: { en: 'Dr. Olena Kovalenko', ua: 'Д-р Олена Коваленко' },
    role: { en: 'Lead Cardiologist & Internist', ua: 'Провідний кардіолог та терапевт' },
    category: 'diagnostics',
    experienceYears: 14,
    rating: 4.98,
    reviewsCount: 214,
    languages: ['EN', 'UA'],
    nextSlot: 'Today, 14:30',
    bio: {
      en: 'European Society of Cardiology fellow specializing in preventive cardiology and complex ECG interpretation.',
      ua: 'Членкиня Європейського товариства кардіологів, спеціалізується на превентивній кардіології та діагностиці.',
    },
  },
  {
    id: 'doc-miller',
    initials: 'DM',
    accentColor: 'from-sky-600 to-cyan-500',
    name: { en: 'Dr. Daniel Miller', ua: 'Д-р Даніель Міллер' },
    role: { en: 'Head of Aesthetic Dentistry', ua: 'Керівник естетичної стоматології' },
    category: 'dental',
    experienceYears: 11,
    rating: 4.96,
    reviewsCount: 189,
    languages: ['EN', 'UA', 'DE'],
    nextSlot: 'Tomorrow, 10:00',
    bio: {
      en: 'Microscope-assisted restorative specialist focused on minimally invasive ceramic veneers and digital workflows.',
      ua: 'Спеціаліст із мікроскопічної реставрації, цифрового дизайну усмішки та керамічних вінірів.',
    },
  },
  {
    id: 'doc-savchenko',
    initials: 'IS',
    accentColor: 'from-indigo-600 to-teal-500',
    name: { en: 'Dr. Iryna Savchenko', ua: 'Д-р Ірина Савченко' },
    role: { en: 'Preventive Medicine Director', ua: 'Директорка превентивної медицини' },
    category: 'preventive',
    experienceYears: 16,
    rating: 4.99,
    reviewsCount: 276,
    languages: ['EN', 'UA'],
    nextSlot: 'Today, 16:00',
    bio: {
      en: 'Designs data-driven longevity panels, metabolic optimization plans, and corporate executive health programs.',
      ua: 'Розробляє індивідуальні чекап-програми, протоколи метаболічного здоровʼя та корпоративної медицини.',
    },
  },
  {
    id: 'doc-bondar',
    initials: 'MB',
    accentColor: 'from-emerald-600 to-teal-600',
    name: { en: 'Dr. Maksym Bondar', ua: 'Д-р Максим Бондар' },
    role: { en: 'Orthopedic Rehab Lead', ua: 'Провідний лікар-реабілітолог' },
    category: 'rehab',
    experienceYears: 9,
    rating: 4.93,
    reviewsCount: 142,
    languages: ['EN', 'UA'],
    nextSlot: 'Tomorrow, 11:30',
    bio: {
      en: 'Evidence-based physical rehabilitation for spine health, post-operative recovery, and athletic performance.',
      ua: 'Доказова фізична реабілітація хребта, післяопераційне відновлення та спортивна медицина.',
    },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: { en: 'Natalie V.', ua: 'Наталія В.' },
    service: {
      en: 'Executive Longevity Panel',
      ua: 'Преміум чекап крові',
    },
    rating: 5,
    date: '2026-11-28',
    text: {
      en: 'Loved knowing the exact bundle price upfront in the calculator. Zero waiting room delays and Dr. Savchenko walked me through every biomarker clearly.',
      ua: 'Дуже зручно, що вартість комплексу видно одразу в калькуляторі. Жодних черг, а д-р Савченко детально пояснила кожен показник.',
    },
  },
  {
    id: 'rev-2',
    author: { en: 'Andrew K.', ua: 'Андрій К.' },
    service: {
      en: 'Swiss AirFlow Hygiene',
      ua: 'Професійна гігієна AirFlow',
    },
    rating: 5,
    date: '2026-12-03',
    text: {
      en: 'Booked in two clicks from my phone, received instant confirmation, and the 3D intraoral scan was remarkably thorough and comfortable.',
      ua: 'Записався з телефону за два кліки, миттєво отримав підтвердження. Процедура GBT та 3D-сканування пройшли абсолютно безболісно.',
    },
  },
  {
    id: 'rev-3',
    author: { en: 'Sophia L.', ua: 'Софія Л.' },
    service: {
      en: 'Cardiac Diagnostics + Rehab',
      ua: 'Кардіодіагностика + Реабілітація',
    },
    rating: 5,
    date: '2026-12-09',
    text: {
      en: 'Combined two appointments with the automatic package discount. Both specialists shared notes seamlessly before I even entered the second room.',
      ua: 'Обʼєднала два візити з пакетною знижкою. Обидва лікарі вже мали результати в системі до початку другої консультації.',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'How does the multi-procedure package discount work?',
      ua: 'Як працює автоматична знижка на комплекс послуг?',
    },
    answer: {
      en: 'Selecting 2 services in the calculator applies a 5% bundle discount; selecting 3 or more services automatically unlocks a 10% comprehensive care discount.',
      ua: 'При виборі 2 послуг у калькуляторі активується знижка 5%, а при виборі 3 і більше процедур автоматично застосовується комплексна знижка 10%.',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Can I reschedule or cancel my online booking?',
      ua: 'Чи можу я перенести або скасувати онлайн-запис?',
    },
    answer: {
      en: 'Yes. Free rescheduling is available up to 12 hours before your confirmed slot via phone or your confirmation link.',
      ua: 'Так. Безкоштовне перенесення або скасування доступне щонайменше за 12 годин до візиту за телефоном або через повідомлення підтвердження.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Are prices updated in real time from the clinic system?',
      ua: 'Чи актуальні ціни в каталозі на момент запису?',
    },
    answer: {
      en: 'Yes. Try switching to Admin Dashboard in the top navigation bar, editing any price, and switching back to Client View to verify live synchronization.',
      ua: 'Так. Перемкніться на «Адмін-панель» у верхньому меню, змініть будь-яку ціну і поверніться в клієнтський режим — суми оновляться миттєво.',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'How does the clinic receive online booking requests?',
      ua: 'Як клініка отримує онлайн-заявки з порталу?',
    },
    answer: {
      en: 'Every booking is saved to the Admin Dashboard CRM queue and simultaneously dispatched via the configurable Webhook module (compatible with n8n, Zapier, HubSpot, or custom REST APIs).',
      ua: 'Кожна заявка зберігається в Адмін-панелі та одночасно відправляється через модуль Webhook (сумісний із n8n, Zapier, CRM-системами або власним API).',
    },
  },
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'BK-2026-841',
    patientName: 'Victoria Marchenko',
    phone: '+380 67 412 88 90',
    email: 'v.marchenko@example.com',
    specialistId: 'doc-savchenko',
    specialistName: 'Dr. Iryna Savchenko',
    serviceIds: ['srv-exec-checkup', 'srv-cardio-checkup'],
    serviceNames: [
      'Executive Longevity Blood & Hormone Panel',
      'Comprehensive Cardiac & ECG Diagnostics',
    ],
    date: '2026-12-16',
    timeSlot: '10:30',
    subtotalUsd: 405,
    discountPercent: 5,
    totalUsd: 384.75,
    notes: 'Annual executive checkup before travel.',
    status: 'Confirmed',
    createdAt: '2026-12-14T09:15:00.000Z',
    webhookDelivered: true,
  },
  {
    id: 'BK-2026-842',
    patientName: 'Marcus Lindholm',
    phone: '+1 (312) 555-0194',
    email: 'm.lindholm@example.com',
    specialistId: 'doc-miller',
    specialistName: 'Dr. Daniel Miller',
    serviceIds: ['srv-dental-airflow'],
    serviceNames: ['Swiss Guided Biofilm & AirFlow Hygiene'],
    date: '2026-12-16',
    timeSlot: '14:00',
    subtotalUsd: 135,
    discountPercent: 0,
    totalUsd: 135,
    notes: 'Prefers English-speaking hygienist.',
    status: 'New',
    createdAt: '2026-12-14T15:40:00.000Z',
    webhookDelivered: true,
  },
  {
    id: 'BK-2026-843',
    patientName: 'Dmytro Polishchuk',
    phone: '+380 50 903 11 45',
    email: 'd.polishchuk@example.com',
    specialistId: 'doc-bondar',
    specialistName: 'Dr. Maksym Bondar',
    serviceIds: ['srv-physio-spine', 'srv-sports-recovery', 'srv-mri-consult'],
    serviceNames: [
      'Orthopedic Spine & Posture Rehabilitation',
      'Sports Injury & Joint Mobility Protocol',
      'High-Resolution Ultrasound & Vascular Doppler',
    ],
    date: '2026-12-15',
    timeSlot: '16:30',
    subtotalUsd: 375,
    discountPercent: 10,
    totalUsd: 337.5,
    notes: 'Lower back mobility follow-up.',
    status: 'Completed',
    createdAt: '2026-12-13T11:20:00.000Z',
    webhookDelivered: true,
  },
];

export const TIME_SLOTS = [
  '09:00',
  '10:30',
  '12:00',
  '14:00',
  '15:30',
  '17:00',
] as const;

export function calculateBundleTotals(selectedServices: ClinicService[]): {
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  total: number;
  totalMinutes: number;
} {
  const subtotal = selectedServices.reduce((sum, s) => sum + s.priceUsd, 0);
  const totalMinutes = selectedServices.reduce((sum, s) => sum + s.durationMin, 0);
  const discountPercent =
    selectedServices.length >= 3 ? 10 : selectedServices.length === 2 ? 5 : 0;
  const discountAmount = Math.round(subtotal * (discountPercent / 100) * 100) / 100;
  const total = Math.round((subtotal - discountAmount) * 100) / 100;
  return { subtotal, discountPercent, discountAmount, total, totalMinutes };
}
