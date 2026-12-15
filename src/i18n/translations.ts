import type { Language, ServiceCategory } from '../types/clinic';

export interface Dictionary {
  brandSub: string;
  navServices: string;
  navSpecialists: string;
  navCalculator: string;
  navReviews: string;
  navFaq: string;
  modeClient: string;
  modeAdmin: string;
  heroBadge: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  statPatients: string;
  statRating: string;
  statResponse: string;
  catalogTitle: string;
  catalogSubtitle: string;
  searchPlaceholder: string;
  categoryAll: string;
  categories: Record<ServiceCategory, string>;
  durationUnit: string;
  addToCalc: string;
  addedToCalc: string;
  bookNow: string;
  noServicesFound: string;
  calcTitle: string;
  calcSubtitle: string;
  calcEmpty: string;
  calcDiscountHint: string;
  calcSubtotal: string;
  calcDiscount: string;
  calcDuration: string;
  calcTotal: string;
  calcBookBundle: string;
  calcClear: string;
  specialistsTitle: string;
  specialistsSubtitle: string;
  yearsExp: string;
  reviewsLabel: string;
  nextAvailable: string;
  bookWithDoctor: string;
  bookingTitle: string;
  bookingSubtitle: string;
  fieldPatientName: string;
  fieldPhone: string;
  fieldEmail: string;
  fieldSpecialist: string;
  fieldDate: string;
  fieldTime: string;
  fieldNotes: string;
  selectedProcedures: string;
  submitBooking: string;
  submittingBooking: string;
  bookingSuccessTitle: string;
  bookingSuccessBody: string;
  openAdminHint: string;
  reviewsTitle: string;
  faqTitle: string;
  adminTitle: string;
  adminSubtitle: string;
  adminTabBookings: string;
  adminTabPricing: string;
  adminTabWebhook: string;
  kpiTotalBookings: string;
  kpiProjectedRevenue: string;
  kpiPendingCount: string;
  kpiWebhookStatus: string;
  colPatient: string;
  colServices: string;
  colDoctorSlot: string;
  colTotal: string;
  colStatus: string;
  priceEditorHint: string;
  priceResetDefaults: string;
  webhookUrlLabel: string;
  webhookSimMode: string;
  webhookTestPing: string;
  webhookLogsTitle: string;
  footerNote: string;
}

export const TRANSLATIONS: Record<Language, Dictionary> = {
  en: {
    brandSub: 'Executive Medical & Wellness Portal',
    navServices: 'Services',
    navSpecialists: 'Specialists',
    navCalculator: 'Calculator',
    navReviews: 'Reviews',
    navFaq: 'FAQ',
    modeClient: 'Client View',
    modeAdmin: 'Admin Dashboard',
    heroBadge: 'ISO-9001 Certified Digital Clinic | Instant Online Scheduling',
    heroTitle: 'Precision Care With',
    heroHighlight: 'Transparent Pricing',
    heroSubtitle:
      'Compare evidence-based diagnostics, dental aesthetics, and preventive care packages, calculate your exact bundle cost, and confirm your appointment in two clicks.',
    heroCtaPrimary: 'Book Appointment',
    heroCtaSecondary: 'Open Cost Calculator',
    statPatients: '18,400+ Verified Visits',
    statRating: '4.95 / 5.0 Patient Score',
    statResponse: '< 2 min Webhook Sync',
    catalogTitle: 'Medical & Wellness Services',
    catalogSubtitle:
      'Live pricing synchronized directly with the clinic Admin Dashboard. Add multiple procedures to unlock bundle savings.',
    searchPlaceholder: 'Search procedures, diagnostics, or checkups...',
    categoryAll: 'All Services',
    categories: {
      diagnostics: 'Diagnostics',
      dental: 'Dental & Aesthetics',
      preventive: 'Preventive Checkups',
      rehab: 'Rehabilitation',
    },
    durationUnit: 'min',
    addToCalc: 'Add to Calculator',
    addedToCalc: 'In Calculator',
    bookNow: 'Book Now',
    noServicesFound: 'No procedures match your search filter.',
    calcTitle: 'Interactive Treatment Cost Calculator',
    calcSubtitle:
      'Select 2 services for a 5% package discount or 3+ services for a 10% comprehensive care discount.',
    calcEmpty: 'Select procedures from the catalog or click items on the left to estimate your visit.',
    calcDiscountHint: 'Bundle savings applied automatically',
    calcSubtotal: 'Subtotal',
    calcDiscount: 'Package Discount',
    calcDuration: 'Estimated Duration',
    calcTotal: 'Estimated Total',
    calcBookBundle: 'Transfer Plan to Booking Form',
    calcClear: 'Clear Selection',
    specialistsTitle: 'Senior Clinical Specialists',
    specialistsSubtitle:
      'Board-certified physicians and specialists with direct online calendar access.',
    yearsExp: 'yrs exp.',
    reviewsLabel: 'reviews',
    nextAvailable: 'Next slot',
    bookWithDoctor: 'Book with Specialist',
    bookingTitle: '2-Click Online Appointment',
    bookingSubtitle:
      'Pick your specialist and preferred slot. Submissions appear immediately in Admin Dashboard and dispatch via Webhook.',
    fieldPatientName: 'Patient Full Name *',
    fieldPhone: 'Phone Number *',
    fieldEmail: 'Email Address *',
    fieldSpecialist: 'Preferred Specialist',
    fieldDate: 'Appointment Date *',
    fieldTime: 'Preferred Time Slot *',
    fieldNotes: 'Clinical Notes or Symptoms (optional)',
    selectedProcedures: 'Selected Procedures',
    submitBooking: 'Confirm Online Booking',
    submittingBooking: 'Syncing with Clinic CRM...',
    bookingSuccessTitle: 'Appointment Request Confirmed',
    bookingSuccessBody:
      'Your visit has been logged and synced with the clinic reception desk.',
    openAdminHint: 'Inspect this request in Admin Dashboard',
    reviewsTitle: 'Verified Patient Reviews',
    faqTitle: 'Frequently Asked Questions',
    adminTitle: 'Clinic Operations & Admin Dashboard',
    adminSubtitle:
      'Manage incoming client bookings, update live catalog prices, and configure outbound CRM/n8n webhooks.',
    adminTabBookings: 'Incoming Bookings',
    adminTabPricing: 'Live Price List',
    adminTabWebhook: 'Webhook Integration',
    kpiTotalBookings: 'Total Requests',
    kpiProjectedRevenue: 'Projected Revenue',
    kpiPendingCount: 'New / Pending',
    kpiWebhookStatus: 'Webhook Engine',
    colPatient: 'Patient',
    colServices: 'Procedures',
    colDoctorSlot: 'Specialist & Slot',
    colTotal: 'Amount',
    colStatus: 'Status',
    priceEditorHint:
      'Any price edited here updates the Client View catalog and Cost Calculator instantaneously.',
    priceResetDefaults: 'Reset Default Prices',
    webhookUrlLabel: 'Outbound Booking Webhook URL',
    webhookSimMode: 'Safe Simulation Mode (Recommended for Demo)',
    webhookTestPing: 'Send Test Webhook Ping',
    webhookLogsTitle: 'Recent Webhook Delivery Logs',
    footerNote: 'MedCore Service Booking Portal - React 18, TypeScript & Live Admin CRM Demo.',
  },
  ua: {
    brandSub: 'Корпоративний медичний портал та онлайн-запис',
    navServices: 'Послуги',
    navSpecialists: 'Лікарі',
    navCalculator: 'Калькулятор',
    navReviews: 'Відгуки',
    navFaq: 'FAQ',
    modeClient: 'Клієнтський портал',
    modeAdmin: 'Адмін-панель',
    heroBadge: 'Сертифікована цифрова клініка ISO-9001 | Миттєвий запис',
    heroTitle: 'Точна діагностика та',
    heroHighlight: 'прозорий прайс-лист',
    heroSubtitle:
      'Обирайте доказову діагностику, естетичну стоматологію та комплексні чекапи, розраховуйте вартість лікування онлайн і бронюйте візит у 2 кліки.',
    heroCtaPrimary: 'Записатися онлайн',
    heroCtaSecondary: 'Калькулятор вартості',
    statPatients: '18 400+ успішних візитів',
    statRating: '4.95 / 5.0 рейтинг пацієнтів',
    statResponse: '< 2 хв синхронізація CRM',
    catalogTitle: 'Каталог медичних послуг',
    catalogSubtitle:
      'Ціни синхронізуються в реальному часі з Адмін-панеллю. Додайте кілька процедур для автоматичної пакетної знижки.',
    searchPlaceholder: 'Пошук процедур, діагностики або чекапів...',
    categoryAll: 'Усі послуги',
    categories: {
      diagnostics: 'Діагностика',
      dental: 'Стоматологія та естетика',
      preventive: 'Профілактичні чекапи',
      rehab: 'Реабілітація',
    },
    durationUnit: 'хв',
    addToCalc: 'У калькулятор',
    addedToCalc: 'У калькуляторі',
    bookNow: 'Записатися',
    noServicesFound: 'За вашим запитом послуг не знайдено.',
    calcTitle: 'Інтерактивний калькулятор вартості лікування',
    calcSubtitle:
      'Оберіть 2 процедури для знижки 5% або 3+ процедури для комплексної знижки 10%.',
    calcEmpty: 'Оберіть послуги з каталогу або списку зліва, щоб розрахувати вартість візиту.',
    calcDiscountHint: 'Пакетна знижка застосовується автоматично',
    calcSubtotal: 'Проміжна сума',
    calcDiscount: 'Пакетна знижка',
    calcDuration: 'Орієнтовна тривалість',
    calcTotal: 'Разом до сплати',
    calcBookBundle: 'Передати набір у форму запису',
    calcClear: 'Очистити вибір',
    specialistsTitle: 'Провідні спеціалісти клініки',
    specialistsSubtitle:
      'Лікарі вищої категорії з багаторічним досвідом та прямим онлайн-розкладом.',
    yearsExp: 'р. стажу',
    reviewsLabel: 'відгуків',
    nextAvailable: 'Найближчий слот',
    bookWithDoctor: 'Записатися до лікаря',
    bookingTitle: 'Онлайн-запис у 2 кліки',
    bookingSubtitle:
      'Оберіть спеціаліста та зручний час. Заявка миттєво зʼявляється в Адмін-панелі та відправляється через Webhook.',
    fieldPatientName: 'ПІБ пацієнта *',
    fieldPhone: 'Номер телефону *',
    fieldEmail: 'Електронна пошта *',
    fieldSpecialist: 'Обраний спеціаліст',
    fieldDate: 'Дата візиту *',
    fieldTime: 'Зручний час *',
    fieldNotes: 'Коментар або скарги (необовʼязково)',
    selectedProcedures: 'Обрані процедури',
    submitBooking: 'Підтвердити онлайн-запис',
    submittingBooking: 'Синхронізація з CRM клініки...',
    bookingSuccessTitle: 'Заявку на прийом підтверджено',
    bookingSuccessBody:
      'Ваш запис успішно збережено та передано на рецепцію клініки.',
    openAdminHint: 'Переглянути заявку в Адмін-панелі',
    reviewsTitle: 'Перевірені відгуки пацієнтів',
    faqTitle: 'Часті запитання',
    adminTitle: 'Операційна Адмін-панель клініки',
    adminSubtitle:
      'Керуйте вхідними заявками, змінюйте ціни прайс-листа в реальному часі та налаштовуйте Webhook-інтеграцію.',
    adminTabBookings: 'Вхідні заявки',
    adminTabPricing: 'Редактор прайс-листа',
    adminTabWebhook: 'Налаштування Webhook',
    kpiTotalBookings: 'Усього заявок',
    kpiProjectedRevenue: 'Очікуваний дохід',
    kpiPendingCount: 'Нові заявки',
    kpiWebhookStatus: 'Модуль Webhook',
    colPatient: 'Пацієнт',
    colServices: 'Процедури',
    colDoctorSlot: 'Лікар та час',
    colTotal: 'Сума',
    colStatus: 'Статус',
    priceEditorHint:
      'Будь-яка зміна ціни миттєво оновлює клієнтський каталог та калькулятор вартості.',
    priceResetDefaults: 'Скинути базові ціни',
    webhookUrlLabel: 'URL вихідного Webhook для заявок',
    webhookSimMode: 'Безпечний режим симуляції (для демо)',
    webhookTestPing: 'Надіслати тестовий Webhook',
    webhookLogsTitle: 'Журнал доставки Webhook',
    footerNote: 'MedCore Service Booking Portal - React 18, TypeScript та інтерактивна Адмін-панель.',
  },
};
