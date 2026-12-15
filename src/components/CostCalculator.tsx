import { Calculator, Check, Clock, Sparkles, Trash2 } from 'lucide-react';
import { calculateBundleTotals } from '../data/clinicData';
import type { Dictionary } from '../i18n/translations';
import type { ClinicService, Language } from '../types/clinic';

interface CostCalculatorProps {
  lang: Language;
  dict: Dictionary;
  services: ClinicService[];
  selectedIds: string[];
  onToggleService: (id: string) => void;
  onClear: () => void;
  onTransferToBooking: () => void;
}

export function CostCalculator({
  lang,
  dict,
  services,
  selectedIds,
  onToggleService,
  onClear,
  onTransferToBooking,
}: CostCalculatorProps) {
  const selectedServices = services.filter((s) => selectedIds.includes(s.id));
  const totals = calculateBundleTotals(selectedServices);

  return (
    <section id="calculator" className="scroll-mt-24 py-12">
      <div className="rounded-3xl border border-teal-200/80 bg-white p-6 shadow-xl shadow-teal-950/5 sm:p-8">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              <Calculator className="h-3.5 w-3.5" />
              {dict.calcDiscountHint}
            </div>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {dict.calcTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{dict.calcSubtitle}</p>
          </div>

          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 md:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {dict.calcClear}
            </button>
          )}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Selectable Procedures List */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
            {services.map((service) => {
              const checked = selectedIds.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onToggleService(service.id)}
                  className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                    checked
                      ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-600/20'
                      : 'border-slate-200 bg-slate-50/50 hover:border-teal-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                        checked
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {service.name[lang]}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                        <Clock className="h-3 w-3" />
                        <span>
                          {service.durationMin} {dict.durationUnit}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-sm font-bold text-teal-800">
                    ${service.priceUsd}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Summary Panel */}
          <div className="flex flex-col justify-between rounded-2xl bg-slate-900 p-6 text-white lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  {dict.selectedProcedures} ({selectedServices.length})
                </span>
                {totals.discountPercent > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                    <Sparkles className="h-3 w-3" />-{totals.discountPercent}%
                  </span>
                )}
              </div>

              {selectedServices.length === 0 ? (
                <p className="mt-6 rounded-xl border border-slate-800 bg-slate-800/50 p-4 text-sm text-slate-400">
                  {dict.calcEmpty}
                </p>
              ) : (
                <ul className="mt-4 max-h-44 space-y-2 overflow-y-auto pr-1">
                  {selectedServices.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-slate-800/70 px-3 py-2 text-xs"
                    >
                      <span className="truncate text-slate-200">{s.name[lang]}</span>
                      <span className="shrink-0 font-mono font-semibold text-teal-300">
                        ${s.priceUsd}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <dl className="mt-6 space-y-2.5 border-t border-slate-800 pt-4 text-sm">
                <div className="flex justify-between text-slate-400">
                  <dt>{dict.calcDuration}</dt>
                  <dd className="font-mono text-slate-200">
                    {totals.totalMinutes} {dict.durationUnit}
                  </dd>
                </div>
                <div className="flex justify-between text-slate-400">
                  <dt>{dict.calcSubtotal}</dt>
                  <dd className="font-mono text-slate-200">${totals.subtotal.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <dt>
                    {dict.calcDiscount} ({totals.discountPercent}%)
                  </dt>
                  <dd className="font-mono">-${totals.discountAmount.toFixed(2)}</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-slate-800 pt-3">
                  <dt className="text-base font-bold text-white">{dict.calcTotal}</dt>
                  <dd className="font-mono text-2xl font-extrabold text-teal-300">
                    ${totals.total.toFixed(2)}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              disabled={selectedServices.length === 0}
              onClick={onTransferToBooking}
              className="mt-6 w-full rounded-xl bg-teal-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/20 transition hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {dict.calcBookBundle}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
