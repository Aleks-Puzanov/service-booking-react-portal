import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  HeartPulse,
  LayoutDashboard,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
} from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard';
import { BookingSection } from './components/BookingSection';
import { CostCalculator } from './components/CostCalculator';
import {
  calculateBundleTotals,
  FAQ_ITEMS,
  INITIAL_BOOKINGS,
  INITIAL_SERVICES,
  REVIEWS,
  SPECIALISTS,
} from './data/clinicData';
import { TRANSLATIONS } from './i18n/translations';
import {
  dispatchBookingWebhook,
  formatBookingForWebhook,
  getDefaultWebhookConfig,
  type WebhookConfig,
} from './services/webhookService';
import type {
  BookingRecord,
  BookingStatus,
  ClinicService,
  Language,
  ServiceCategory,
  WebhookLogEntry,
} from './types/clinic';

const BOOKINGS_STORAGE_KEY = 'medcore_bookings_v1';
const SERVICES_STORAGE_KEY = 'medcore_services_v1';

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [viewMode, setViewMode] = useState<'client' | 'admin'>(() =>
    window.location.hash.includes('admin') ? 'admin' : 'client'
  );
  const [services, setServices] = useState<ClinicService[]>(() =>
    loadState(SERVICES_STORAGE_KEY, INITIAL_SERVICES)
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadState(BOOKINGS_STORAGE_KEY, INITIAL_BOOKINGS)
  );
  const [webhookConfig, setWebhookConfig] = useState<WebhookConfig>(() =>
    getDefaultWebhookConfig()
  );
  const [webhookLogs, setWebhookLogs] = useState<WebhookLogEntry[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'srv-cardio-checkup',
    'srv-exec-checkup',
  ]);
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string>(SPECIALISTS[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const dict = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(services));
    } catch {
      // Ignore storage quota errors
    }
  }, [services]);

  const switchView = (mode: 'client' | 'admin') => {
    setViewMode(mode);
    window.location.hash = mode === 'admin' ? '#/admin' : '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((srv) => {
      const categoryOk = activeCategory === 'all' || srv.category === activeCategory;
      if (!categoryOk) return false;
      if (!q) return true;
      return (
        srv.name.en.toLowerCase().includes(q) ||
        srv.name.ua.toLowerCase().includes(q) ||
        srv.description.en.toLowerCase().includes(q) ||
        srv.description.ua.toLowerCase().includes(q)
      );
    });
  }, [services, searchQuery, activeCategory]);

  const toggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToSection = (id: string) => {
    if (viewMode !== 'client') {
      switchView('client');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookDoctor = (docId: string) => {
    setSelectedSpecialistId(docId);
    scrollToSection('booking');
  };

  const handleQuickBookService = (serviceId: string) => {
    setSelectedServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
    scrollToSection('booking');
  };

  const handleCreateBooking = async (input: {
    patientName: string;
    phone: string;
    email: string;
    specialistId: string;
    date: string;
    timeSlot: string;
    notes: string;
  }): Promise<BookingRecord> => {
    const chosenServices = services.filter((s) => selectedServiceIds.includes(s.id));
    const totals = calculateBundleTotals(chosenServices);
    const doctor =
      SPECIALISTS.find((d) => d.id === input.specialistId) ?? SPECIALISTS[0];

    const record: BookingRecord = {
      id: `BK-2026-${Math.floor(850 + Math.random() * 140)}`,
      patientName: input.patientName,
      phone: input.phone,
      email: input.email,
      specialistId: doctor.id,
      specialistName: doctor.name.en,
      serviceIds: chosenServices.map((s) => s.id),
      serviceNames: chosenServices.map((s) => s.name.en),
      date: input.date,
      timeSlot: input.timeSlot,
      subtotalUsd: totals.subtotal,
      discountPercent: totals.discountPercent,
      totalUsd: totals.total,
      notes: input.notes,
      status: 'New',
      createdAt: new Date().toISOString(),
      webhookDelivered: false,
    };

    const log = await dispatchBookingWebhook(
      webhookConfig,
      'booking.created',
      formatBookingForWebhook(record)
    );
    record.webhookDelivered = log.status === 'ok';

    setWebhookLogs((prev) => [log, ...prev].slice(0, 25));
    setBookings((prev) => [record, ...prev]);
    return record;
  };

  const handleUpdateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
    void dispatchBookingWebhook(webhookConfig, 'booking.status_updated', {
      booking_id: bookingId,
      new_status: status,
    }).then((log) => {
      setWebhookLogs((prev) => [log, ...prev].slice(0, 25));
    });
  };

  const handleUpdateServicePrice = (serviceId: string, priceUsd: number) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, priceUsd } : s))
    );
  };

  const handleResetPrices = () => {
    setServices(INITIAL_SERVICES);
  };

  const handleSendTestPing = async () => {
    const log = await dispatchBookingWebhook(webhookConfig, 'webhook.test_ping', {
      clinic: 'MedCore Portal',
      active_bookings: bookings.length,
    });
    setWebhookLogs((prev) => [log, ...prev].slice(0, 25));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-emerald-500 text-white shadow-md shadow-teal-600/20">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-extrabold tracking-tight text-slate-900">
                MedCore Clinic
              </div>
              <div className="hidden text-[11px] font-medium text-slate-500 sm:block">
                {dict.brandSub}
              </div>
            </div>
          </div>

          {viewMode === 'client' && (
            <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="transition hover:text-teal-700"
              >
                {dict.navServices}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('calculator')}
                className="transition hover:text-teal-700"
              >
                {dict.navCalculator}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('specialists')}
                className="transition hover:text-teal-700"
              >
                {dict.navSpecialists}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('reviews')}
                className="transition hover:text-teal-700"
              >
                {dict.navReviews}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('faq')}
                className="transition hover:text-teal-700"
              >
                {dict.navFaq}
              </button>
            </nav>
          )}

          <div className="flex items-center gap-2">
            {/* Language Switcher EN / UA */}
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-md px-2.5 py-1 transition ${
                  lang === 'en'
                    ? 'bg-white text-teal-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ua')}
                className={`rounded-md px-2.5 py-1 transition ${
                  lang === 'ua'
                    ? 'bg-white text-teal-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                UA
              </button>
            </div>

            {/* Client View / Admin Dashboard Toggle */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => switchView('client')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                  viewMode === 'client'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Stethoscope className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{dict.modeClient}</span>
              </button>
              <button
                type="button"
                onClick={() => switchView('admin')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                  viewMode === 'admin'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span>{dict.modeAdmin}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {viewMode === 'admin' ? (
        <AdminDashboard
          lang={lang}
          dict={dict}
          bookings={bookings}
          services={services}
          webhookConfig={webhookConfig}
          webhookLogs={webhookLogs}
          onUpdateStatus={handleUpdateBookingStatus}
          onUpdatePrice={handleUpdateServicePrice}
          onResetPrices={handleResetPrices}
          onUpdateWebhookConfig={setWebhookConfig}
          onSendTestPing={handleSendTestPing}
        />
      ) : (
        <main className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Hero */}
          <section className="py-12 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
                  <ShieldCheck className="h-4 w-4 text-teal-600" />
                  {dict.heroBadge}
                </div>
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                  {dict.heroTitle}{' '}
                  <span className="text-teal-700">{dict.heroHighlight}</span>
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                  {dict.heroSubtitle}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('booking')}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-600/25 transition hover:bg-teal-700"
                  >
                    <Calendar className="h-4 w-4" />
                    {dict.heroCtaPrimary}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('calculator')}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-teal-500 hover:text-teal-700"
                  >
                    {dict.heroCtaSecondary}
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap gap-6 border-t border-slate-200 pt-6 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-600" />
                    {dict.statPatients}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Star className="h-4 w-4 text-amber-500" />
                    {dict.statRating}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Award className="h-4 w-4 text-emerald-600" />
                    {dict.statResponse}
                  </span>
                </div>
              </div>

              {/* Clean Clinical Visual Card (Zero heavy images, pure SVG + Tailwind) */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-7 text-white shadow-2xl shadow-teal-950/15">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-white/10 px-3 py-1 font-mono text-xs text-teal-200">
                      LIVE CLINIC TELEMETRY
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      Accepting Online Visits
                    </span>
                  </div>

                  <div className="mt-6 space-y-3">
                    {SPECIALISTS.slice(0, 3).map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${doc.accentColor} text-xs font-extrabold text-white`}
                          >
                            {doc.initials}
                          </div>
                          <div>
                            <div className="text-sm font-bold">{doc.name[lang]}</div>
                            <div className="text-xs text-teal-200/80">{doc.role[lang]}</div>
                          </div>
                        </div>
                        <span className="rounded-lg bg-emerald-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                          {doc.nextSlot}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Service Catalog */}
          <section id="services" className="scroll-mt-24 py-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {dict.catalogTitle}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                  {dict.catalogSubtitle}
                </p>
              </div>

              <div className="relative w-full md:w-80">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={dict.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {(['all', 'diagnostics', 'dental', 'preventive', 'rehab'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                      activeCategory === cat
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-400 hover:text-teal-700'
                    }`}
                  >
                    {cat === 'all' ? dict.categoryAll : dict.categories[cat]}
                  </button>
                )
              )}
            </div>

            {filteredServices.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                {dict.noServicesFound}
              </div>
            ) : (
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {filteredServices.map((srv) => {
                  const inCalc = selectedServiceIds.includes(srv.id);
                  return (
                    <article
                      key={srv.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800">
                            {dict.categories[srv.category]}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <Clock className="h-3.5 w-3.5" />
                            {srv.durationMin} {dict.durationUnit}
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
                          {srv.name[lang]}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {srv.description[lang]}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <div className="mb-3 flex items-baseline justify-between">
                          <span className="font-mono text-2xl font-extrabold text-slate-900">
                            ${srv.priceUsd}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuickBookService(srv.id)}
                            className="text-xs font-bold text-teal-700 hover:underline"
                          >
                            {dict.bookNow} -&gt;
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleService(srv.id)}
                          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                            inCalc
                              ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-500/40'
                              : 'bg-slate-900 text-white hover:bg-teal-700'
                          }`}
                        >
                          {inCalc ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              {dict.addedToCalc}
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              {dict.addToCalc}
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Interactive Cost Calculator */}
          <CostCalculator
            lang={lang}
            dict={dict}
            services={services}
            selectedIds={selectedServiceIds}
            onToggleService={toggleService}
            onClear={() => setSelectedServiceIds([])}
            onTransferToBooking={() => scrollToSection('booking')}
          />

          {/* Specialists */}
          <section id="specialists" className="scroll-mt-24 py-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {dict.specialistsTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{dict.specialistsSubtitle}</p>

            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {SPECIALISTS.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${doc.accentColor} text-base font-extrabold text-white shadow-md`}
                      >
                        {doc.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-slate-900">
                          {doc.name[lang]}
                        </h3>
                        <p className="text-xs font-medium text-teal-700">{doc.role[lang]}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 font-bold text-amber-800">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                        {doc.rating} ({doc.reviewsCount})
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                        {doc.experienceYears} {dict.yearsExp}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {doc.bio[lang]}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="mb-3 flex items-center justify-between text-xs">
                      <span className="text-slate-500">{dict.nextAvailable}:</span>
                      <span className="font-mono font-bold text-emerald-700">
                        {doc.nextSlot}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBookDoctor(doc.id)}
                      className="w-full rounded-xl border border-teal-600 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-800 transition hover:bg-teal-600 hover:text-white"
                    >
                      {dict.bookWithDoctor}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Online Booking Section */}
          <BookingSection
            lang={lang}
            dict={dict}
            services={services}
            specialists={SPECIALISTS}
            selectedServiceIds={selectedServiceIds}
            selectedSpecialistId={selectedSpecialistId}
            onChangeSpecialist={setSelectedSpecialistId}
            onToggleService={toggleService}
            onCreateBooking={handleCreateBooking}
            onOpenAdmin={() => switchView('admin')}
          />

          {/* Reviews & FAQ */}
          <section id="reviews" className="scroll-mt-24 py-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {dict.reviewsTitle}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="font-mono text-xs text-slate-400">{rev.date}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    &ldquo;{rev.text[lang]}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-sm font-bold text-slate-900">{rev.author[lang]}</div>
                    <div className="text-xs text-teal-700">{rev.service[lang]}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="faq" className="scroll-mt-24 py-10 pb-16">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {dict.faqTitle}
            </h2>
            <div className="mt-6 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-slate-900 hover:bg-slate-50"
                    >
                      <span>{item.question[lang]}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                        {item.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      )}

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:px-6">
          <span>{dict.footerNote}</span>
          <a
            href="https://github.com/Aleks-Puzanov/service-booking-react-portal"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
          >
            GitHub Repository
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
