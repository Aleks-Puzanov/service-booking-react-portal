import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Send, ShieldCheck, UserCheck } from 'lucide-react';
import { calculateBundleTotals, TIME_SLOTS } from '../data/clinicData';
import type { Dictionary } from '../i18n/translations';
import type {
  BookingRecord,
  ClinicService,
  Language,
  Specialist,
} from '../types/clinic';

interface BookingSectionProps {
  lang: Language;
  dict: Dictionary;
  services: ClinicService[];
  specialists: Specialist[];
  selectedServiceIds: string[];
  selectedSpecialistId: string;
  onChangeSpecialist: (id: string) => void;
  onToggleService: (id: string) => void;
  onCreateBooking: (input: {
    patientName: string;
    phone: string;
    email: string;
    specialistId: string;
    date: string;
    timeSlot: string;
    notes: string;
  }) => Promise<BookingRecord>;
  onOpenAdmin: () => void;
}

export function BookingSection({
  lang,
  dict,
  services,
  specialists,
  selectedServiceIds,
  selectedSpecialistId,
  onChangeSpecialist,
  onToggleService,
  onCreateBooking,
  onOpenAdmin,
}: BookingSectionProps) {
  const defaultDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(defaultDate);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[1]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<BookingRecord | null>(null);

  const activeServices = services.filter((s) => selectedServiceIds.includes(s.id));
  const totals = calculateBundleTotals(activeServices);

  const fillDemoPatient = () => {
    setPatientName(lang === 'ua' ? 'Олександр Кравчук' : 'Alex Kravchuk');
    setPhone('+380 67 555 24 10');
    setEmail('alex.kravchuk@example.com');
    setNotes(
      lang === 'ua'
        ? 'Прошу надіслати підтвердження та результати аналізів на email.'
        : 'Please share preparation checklist and digital report via email.'
    );
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeServices.length === 0) {
      setError(
        lang === 'ua'
          ? 'Оберіть хоча б одну послугу для запису.'
          : 'Please select at least one procedure.'
      );
      return;
    }
    if (patientName.trim().length < 2 || phone.trim().length < 7 || !email.includes('@')) {
      setError(
        lang === 'ua'
          ? 'Заповніть коректно ПІБ, телефон та email.'
          : 'Please enter a valid patient name, phone number, and email.'
      );
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const booking = await onCreateBooking({
        patientName: patientName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        specialistId: selectedSpecialistId,
        date,
        timeSlot,
        notes: notes.trim(),
      });
      setCreatedBooking(booking);
      setPatientName('');
      setPhone('');
      setEmail('');
      setNotes('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="scroll-mt-24 py-12">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
        <div className="grid lg:grid-cols-12">
          {/* Left Context & Selected Services */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-200">
                <Calendar className="h-3.5 w-3.5" />
                {dict.heroCtaPrimary}
              </div>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {dict.bookingTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-teal-100/80">
                {dict.bookingSubtitle}
              </p>

              <div className="mt-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  {dict.selectedProcedures} ({activeServices.length})
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {services.map((srv) => {
                    const selected = selectedServiceIds.includes(srv.id);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => onToggleService(srv.id)}
                        className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition ${
                          selected
                            ? 'border-teal-300 bg-teal-400/20 text-white'
                            : 'border-white/15 bg-white/5 text-teal-100/70 hover:bg-white/10'
                        }`}
                      >
                        {srv.name[lang]} (${srv.priceUsd})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs text-teal-100">
                <span>{dict.calcSubtotal}</span>
                <span className="font-mono">${totals.subtotal.toFixed(2)}</span>
              </div>
              {totals.discountPercent > 0 && (
                <div className="mt-1.5 flex items-center justify-between text-xs text-emerald-300">
                  <span>
                    {dict.calcDiscount} ({totals.discountPercent}%)
                  </span>
                  <span className="font-mono">-${totals.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="mt-3 flex items-baseline justify-between border-t border-white/15 pt-3">
                <span className="text-sm font-bold">{dict.calcTotal}</span>
                <span className="font-mono text-2xl font-extrabold text-white">
                  ${totals.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            {createdBooking ? (
              <div className="flex h-full flex-col justify-center space-y-5 py-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <div className="font-mono text-xs font-bold uppercase text-teal-700">
                    ID: {createdBooking.id}
                  </div>
                  <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                    {dict.bookingSuccessTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{dict.bookingSuccessBody}</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div>
                      <span className="text-xs text-slate-500">{dict.colPatient}</span>
                      <div className="font-semibold text-slate-900">
                        {createdBooking.patientName}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">{dict.colDoctorSlot}</span>
                      <div className="font-semibold text-slate-900">
                        {createdBooking.specialistName} ({createdBooking.date},{' '}
                        {createdBooking.timeSlot})
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">{dict.colTotal}</span>
                      <div className="font-mono font-bold text-teal-700">
                        ${createdBooking.totalUsd.toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">Webhook Sync</span>
                      <div className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <ShieldCheck className="h-4 w-4" />
                        HTTP 200 OK
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
                  >
                    <UserCheck className="h-4 w-4" />
                    {dict.openAdminHint}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreatedBooking(null)}
                    className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {dict.bookNow}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {dict.fieldSpecialist}
                  </span>
                  <button
                    type="button"
                    onClick={fillDemoPatient}
                    className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 transition hover:bg-teal-100"
                  >
                    {lang === 'ua' ? 'Заповнити демо-дані' : 'Auto-Fill Demo Patient'}
                  </button>
                </div>

                <select
                  value={selectedSpecialistId}
                  onChange={(e) => onChangeSpecialist(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
                >
                  {specialists.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name[lang]} - {doc.role[lang]}
                    </option>
                  ))}
                </select>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {dict.fieldDate}
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {dict.fieldTime}
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`inline-flex items-center justify-center gap-1 rounded-lg border py-2 font-mono text-xs font-semibold transition ${
                            timeSlot === slot
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400'
                          }`}
                        >
                          <Clock className="h-3 w-3" />
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {dict.fieldPatientName}
                    </label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder={lang === 'ua' ? 'Олександр Кравчук' : 'Alex Kravchuk'}
                      required
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {dict.fieldPhone}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+380 67 555 24 10"
                      required
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {dict.fieldEmail}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patient@example.com"
                    required
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {dict.fieldNotes}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? dict.submittingBooking : dict.submitBooking}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
