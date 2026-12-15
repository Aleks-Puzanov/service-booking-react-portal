import { useState } from 'react';
import {
  Activity,
  CalendarCheck2,
  ClipboardList,
  DollarSign,
  RotateCcw,
  Send,
  Sliders,
  Webhook,
} from 'lucide-react';
import type { Dictionary } from '../i18n/translations';
import type { WebhookConfig } from '../services/webhookService';
import type {
  BookingRecord,
  BookingStatus,
  ClinicService,
  Language,
  WebhookLogEntry,
} from '../types/clinic';

interface AdminDashboardProps {
  lang: Language;
  dict: Dictionary;
  bookings: BookingRecord[];
  services: ClinicService[];
  webhookConfig: WebhookConfig;
  webhookLogs: WebhookLogEntry[];
  onUpdateStatus: (bookingId: string, status: BookingStatus) => void;
  onUpdatePrice: (serviceId: string, priceUsd: number) => void;
  onResetPrices: () => void;
  onUpdateWebhookConfig: (config: WebhookConfig) => void;
  onSendTestPing: () => Promise<void>;
}

type AdminTab = 'bookings' | 'pricing' | 'webhook';

const STATUS_OPTIONS: BookingStatus[] = ['New', 'Confirmed', 'Completed'];

export function AdminDashboard({
  lang,
  dict,
  bookings,
  services,
  webhookConfig,
  webhookLogs,
  onUpdateStatus,
  onUpdatePrice,
  onResetPrices,
  onUpdateWebhookConfig,
  onSendTestPing,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>('bookings');
  const [pinging, setPinging] = useState(false);

  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalUsd, 0);
  const pendingCount = bookings.filter((b) => b.status === 'New').length;

  const handleTestPing = async () => {
    setPinging(true);
    try {
      await onSendTestPing();
    } finally {
      setPinging(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-teal-300">
            <Activity className="h-3.5 w-3.5" />
            Live Sync Enabled
          </span>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {dict.adminTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{dict.adminSubtitle}</p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{dict.kpiTotalBookings}</span>
            <ClipboardList className="h-4 w-4 text-teal-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900">
            {bookings.length}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{dict.kpiProjectedRevenue}</span>
            <DollarSign className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-emerald-700">
            ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{dict.kpiPendingCount}</span>
            <CalendarCheck2 className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 font-mono text-2xl font-extrabold text-amber-600">
            {pendingCount}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{dict.kpiWebhookStatus}</span>
            <Webhook className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-900">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            {webhookConfig.simulationMode ? 'Simulation Ready' : 'Live HTTP POST'}
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setTab('bookings')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            tab === 'bookings'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ClipboardList className="h-4 w-4" />
          {dict.adminTabBookings} ({bookings.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('pricing')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            tab === 'pricing'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sliders className="h-4 w-4" />
          {dict.adminTabPricing}
        </button>
        <button
          type="button"
          onClick={() => setTab('webhook')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            tab === 'webhook'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Webhook className="h-4 w-4" />
          {dict.adminTabWebhook} ({webhookLogs.length})
        </button>
      </div>

      {/* Tab 1: Bookings */}
      {tab === 'bookings' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">{dict.colPatient}</th>
                  <th className="px-5 py-3.5">{dict.colServices}</th>
                  <th className="px-5 py-3.5">{dict.colDoctorSlot}</th>
                  <th className="px-5 py-3.5">{dict.colTotal}</th>
                  <th className="px-5 py-3.5">{dict.colStatus}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 align-top">
                      <div className="font-mono text-[11px] font-semibold text-teal-700">
                        {booking.id}
                      </div>
                      <div className="font-bold text-slate-900">{booking.patientName}</div>
                      <div className="text-xs text-slate-500">{booking.phone}</div>
                      <div className="text-xs text-slate-400">{booking.email}</div>
                    </td>
                    <td className="max-w-xs px-5 py-4 align-top">
                      <ul className="space-y-1 text-xs text-slate-700">
                        {booking.serviceNames.map((name) => (
                          <li key={name} className="truncate font-medium">
                            - {name}
                          </li>
                        ))}
                      </ul>
                      {booking.notes && (
                        <p className="mt-1.5 text-[11px] italic text-slate-500">
                          &ldquo;{booking.notes}&rdquo;
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 align-top text-xs">
                      <div className="font-semibold text-slate-900">{booking.specialistName}</div>
                      <div className="mt-0.5 font-mono text-slate-600">
                        {booking.date} @ {booking.timeSlot}
                      </div>
                    </td>
                    <td className="px-5 py-4 align-top font-mono">
                      <div className="font-bold text-slate-900">
                        ${booking.totalUsd.toFixed(2)}
                      </div>
                      {booking.discountPercent > 0 && (
                        <div className="text-[11px] text-emerald-600">
                          -{booking.discountPercent}% bundle
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <select
                        aria-label={`Status for ${booking.id}`}
                        value={booking.status}
                        onChange={(e) =>
                          onUpdateStatus(booking.id, e.target.value as BookingStatus)
                        }
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold focus:outline-none ${
                          booking.status === 'New'
                            ? 'border-amber-300 bg-amber-50 text-amber-800'
                            : booking.status === 'Confirmed'
                            ? 'border-teal-300 bg-teal-50 text-teal-800'
                            : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        }`}
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Live Price Editor */}
      {tab === 'pricing' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">{dict.priceEditorHint}</p>
            <button
              type="button"
              onClick={onResetPrices}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {dict.priceResetDefaults}
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase text-teal-700">
                    {dict.categories[srv.category]}
                  </div>
                  <div className="truncate text-sm font-bold text-slate-900">
                    {srv.name[lang]}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="font-mono text-sm font-bold text-slate-500">$</span>
                  <input
                    type="number"
                    min={10}
                    max={9999}
                    step={5}
                    value={srv.priceUsd}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      if (!Number.isNaN(next) && next >= 0) {
                        onUpdatePrice(srv.id, next);
                      }
                    }}
                    className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm font-bold text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Webhook Config */}
      {tab === 'webhook' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <label className="block text-sm font-bold text-slate-900">
              {dict.webhookUrlLabel}
            </label>
            <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
              <input
                type="url"
                value={webhookConfig.url}
                onChange={(e) =>
                  onUpdateWebhookConfig({ ...webhookConfig, url: e.target.value })
                }
                placeholder="https://hooks.example.com/clinic-bookings"
                className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
              />
              <button
                type="button"
                disabled={pinging}
                onClick={() => void handleTestPing()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {dict.webhookTestPing}
              </button>
            </div>

            <label className="mt-4 inline-flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={webhookConfig.simulationMode}
                onChange={(e) =>
                  onUpdateWebhookConfig({
                    ...webhookConfig,
                    simulationMode: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              {dict.webhookSimMode}
            </label>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">{dict.webhookLogsTitle}</h3>
            {webhookLogs.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500">
                No webhook deliveries recorded yet. Submit a booking or send a test ping above.
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                {webhookLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                            log.status === 'ok'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          HTTP {log.httpCode}
                        </span>
                        <span className="font-mono font-semibold text-slate-900">{log.event}</span>
                        <span className="font-mono text-slate-500">{log.latencyMs}ms</span>
                        {log.simulated && (
                          <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                            SIMULATED
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="mt-1.5 truncate font-mono text-[11px] text-teal-800">
                      POST {log.url}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
