import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSearch,
  Gauge,
  Landmark,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { NEW_CITIES } from '../data/siteData';
import {
  CHECK_TABS,
  HISTORY_SAMPLE,
  ODOMETER_SAMPLE,
  PDI_GROUPS,
  RTO_SAMPLE,
} from '../data/siteData';

const TAB_ICONS = { pdi: ClipboardCheck, history: FileSearch, rto: Landmark, odometer: Gauge };

const INPUT_CLASS =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[13px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100';
const LABEL_CLASS = 'mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400';

function SampleReport({ tabId }) {
  if (tabId === 'pdi') {
    const passed = PDI_GROUPS.reduce((sum, g) => sum + g.passed, 0);
    const total = PDI_GROUPS.reduce((sum, g) => sum + g.total, 0);
    const attention = PDI_GROUPS.filter((g) => g.status !== 'pass').length;
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-900 p-5 text-white">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-lime">Sample 200-point report</p>
            <p className="mt-1.5 font-display text-[40px] font-bold leading-none">
              {passed}<span className="text-white/50">/{total}</span> checks passed
            </p>
          </div>
          <div className="flex gap-2">
            <span className="rounded-full bg-lime px-3 py-1.5 text-[11px] font-bold text-brand-900">
              {total - passed} minor advisories
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white ring-1 ring-inset ring-white/15">
              {attention} groups need attention
            </span>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {PDI_GROUPS.map((group) => {
            const pct = Math.round((group.passed / group.total) * 100);
            const ok = group.status === 'pass';
            return (
              <div key={group.id} className="rounded-2xl border border-slate-100 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-[13.5px] font-bold text-brand-900">
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-lime-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                    )}
                    {group.title}
                  </p>
                  <span className={`text-[12px] font-bold ${ok ? 'text-lime-600' : 'text-amber-600'}`}>
                    {group.passed}/{group.total} passed
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-brand-25">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${ok ? 'bg-lime-500' : 'bg-amber-400'}`}
                  />
                </div>
                <p className="mt-2 text-[11.5px] leading-relaxed text-slate-500">{group.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (tabId === 'history') {
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-900 p-5 text-white">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-lime">Sample vehicle history report</p>
            <p className="mt-1.5 font-display text-[36px] font-bold leading-none">MH 02 AB 1234 · Clean title</p>
          </div>
          <span className="rounded-full bg-lime px-3 py-1.5 text-[11px] font-bold text-brand-900">1 minor claim</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {HISTORY_SAMPLE.map((item) => (
            <div key={item.label} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4">
              <span
                className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                  item.tone === 'ok' ? 'bg-[#F3FCE4] text-lime-600' : 'bg-amber-50 text-amber-600'
                }`}
              >
                {item.tone === 'ok' ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">{item.label}</p>
                <p className="mt-0.5 text-[13px] font-bold leading-snug text-brand-900">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-2xl bg-brand-25/70 px-4 py-3 text-[11.5px] leading-relaxed text-slate-600">
          <span className="font-bold text-brand-900">Engineer’s note:</span> The single claim was a cosmetic rear bumper
          repaint in 2023. No structural, flood, fire or theft records were found.
        </p>
      </div>
    );
  }

  if (tabId === 'rto') {
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-900 p-5 text-white">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-lime">Sample RTO check report</p>
            <p className="mt-1.5 font-display text-[36px] font-bold leading-none">MH 02 AB 1234 · Active RC</p>
          </div>
          <span className="rounded-full bg-lime px-3 py-1.5 text-[11px] font-bold text-brand-900">Verified</span>
        </div>
        <dl className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-white">
          {RTO_SAMPLE.map(([label, value]) => (
            <div key={label} className="flex items-start justify-between gap-4 px-4 py-3 text-[12.5px]">
              <dt className="font-medium text-slate-500">{label}</dt>
              <dd className="text-right font-bold text-brand-900">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 rounded-2xl bg-brand-25/70 px-4 py-3 text-[11.5px] leading-relaxed text-slate-600">
          RC is active with a clean RTO record. Hypothecation with Mynt Capital can be removed within 7 working days of loan
          closure.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-900 p-5 text-white">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-lime">Sample odometer consistency report</p>
          <p className="mt-1.5 font-display text-[36px] font-bold leading-none">41,230 km · No rollback detected</p>
        </div>
        <span className="rounded-full bg-lime px-3 py-1.5 text-[11px] font-bold text-brand-900">Low risk</span>
      </div>
      <ol className="mt-4 space-y-2.5">
        {ODOMETER_SAMPLE.map((entry, index) => (
          <li key={entry.date} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3FCE4] text-lime-600">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-bold text-brand-900">
                {entry.km} <span className="font-medium text-slate-400">· {entry.source}</span>
              </p>
              <p className="text-[11px] font-medium text-slate-500">{entry.date}</p>
            </div>
            <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-wide text-lime-600">Consistent</span>
            {index < ODOMETER_SAMPLE.length - 1 && <span className="sr-only">next</span>}
          </li>
        ))}
      </ol>
      <p className="mt-3 rounded-2xl bg-brand-25/70 px-4 py-3 text-[11.5px] leading-relaxed text-slate-600">
        All six readings increase steadily with no mismatch against service or insurance records. Tampering risk score: 4/100.
      </p>
    </div>
  );
}

export default function CarCheckPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { notify, addOrder } = useApp();

  const tabParam = searchParams.get('tab');
  const activeTab = CHECK_TABS.find((item) => item.id === tabParam) || CHECK_TABS[0];
  const tabId = activeTab.id;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    reg: '',
    city: 'Mumbai',
    date: '',
    service: tabId,
  });
  const [errors, setErrors] = useState({});
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: tabId }));
  }, [tabId]);

  const switchTab = (id) => {
    const next = new URLSearchParams(searchParams);
    next.set('tab', id);
    setSearchParams(next, { replace: true });
  };

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const selectedService = CHECK_TABS.find((item) => item.id === form.service) || activeTab;

  const submitBooking = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length !== 10) nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    if (form.reg.replace(/[^A-Za-z0-9]/g, '').length < 6) nextErrors.reg = 'Enter a valid registration number or VIN.';
    if (!form.city) nextErrors.city = 'Please choose a city.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const ref = `MYNT-CHK-${Math.floor(10000 + Math.random() * 89999)}`;
    const priceDigits = selectedService.price.replace(/[^\d]/g, '');
    setBooking({ ref, service: selectedService, reg: form.reg.toUpperCase(), name: form.name, city: form.city });
    addOrder?.({
      id: ref,
      type: 'car-check',
      title: `${selectedService.label} · ${form.reg.toUpperCase()}`,
      subtitle: `${form.city}${form.date ? ` · ${form.date}` : ''} · ${selectedService.duration}`,
      amount: priceDigits ? Number(priceDigits) : 0,
      status: 'Booked',
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    });
    notify?.(`${selectedService.label} requested for ${form.reg.toUpperCase()} — reference ${ref}.`);
  };

  const resetForm = () => {
    setBooking(null);
    setForm({ name: '', phone: '', reg: '', city: 'Mumbai', date: '', service: tabId });
    setErrors({});
  };

  return (
    <>
      <PageHero
        eyebrow="Vehicle check services"
        title="Know your car"
        highlight="inside out"
        description="Buying used? Selling yours? Taking delivery of a new car? Our reports and certified engineers give you the full story — accident history, RTO records, odometer checks and a 200-point inspection — before money changes hands."
        breadcrumb={[{ label: 'Car check' }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <BadgeCheck className="h-3.5 w-3.5" /> Every Mynt check includes
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ['200', 'inspection points'],
                ['2 hrs', 'digital report'],
                ['Free', 'car history report'],
                ['38', 'cities covered'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/10 px-3 py-3">
                  <p className="font-display text-[28px] font-bold leading-none text-lime">{value}</p>
                  <p className="mt-1 text-[10.5px] font-medium text-white/75">{label}</p>
                </div>
              ))}
            </div>
          </div>
        }
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12.5px] font-bold text-brand-900">
          <FileSearch className="h-4 w-4" />
          Free car history report
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white ring-1 ring-inset ring-white/20">
          <ShieldCheck className="h-4 w-4 text-lime" />
          Accepted by insurers &amp; lenders
        </span>
      </PageHero>

      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          {/* Tabs */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Car check services">
            {CHECK_TABS.map((item) => {
              const Icon = TAB_ICONS[item.id] ?? FileSearch;
              const active = item.id === tabId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchTab(item.id)}
                  className={`rounded-3xl border p-4 text-left transition ${
                    active
                      ? 'border-brand-300 bg-brand-300 text-white shadow-card-hover'
                      : 'border-brand-100 bg-[#F7F7FF] text-brand-900 hover:border-brand-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${
                        active ? 'bg-white/15 text-lime' : 'bg-white text-brand-400'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        active ? 'bg-lime text-brand-900' : 'bg-white text-brand-400'
                      }`}
                    >
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] font-bold leading-snug">{item.label}</p>
                  <p className={`mt-1 inline-flex items-center gap-1 text-[11px] font-medium ${active ? 'text-white/75' : 'text-slate-500'}`}>
                    <Clock className="h-3 w-3" /> {item.duration}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            {/* Tab content + sample */}
            <div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tabId}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Reveal>
                    <div className="rounded-3xl border border-brand-100 bg-[#F7F7FF] p-5 sm:p-7">
                      <span className="eyebrow bg-white">{activeTab.label}</span>
                      <h2 className="mt-3 font-display text-[36px] font-bold leading-[0.95] text-brand-900 sm:text-[42px]">
                        {activeTab.tagline}
                      </h2>
                      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-slate-600">{activeTab.description}</p>

                      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {activeTab.features.map((feature) => (
                          <div key={feature} className="flex items-start gap-2.5 rounded-2xl bg-white px-4 py-3 text-[12.5px] font-semibold text-brand-900 shadow-sm">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-brand-900">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            </span>
                            {feature}
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-dashed border-brand-100 pt-4 text-[12.5px]">
                        <span className="flex items-baseline gap-1.5">
                          <span className="font-medium text-slate-500">Price</span>
                          <span className="font-display text-[26px] font-bold text-brand-400">{activeTab.price}</span>
                        </span>
                        <span className="flex items-center gap-1.5 font-medium text-slate-500">
                          <Clock className="h-4 w-4 text-brand-300" /> Report in {activeTab.duration}
                        </span>
                        <span className="flex items-center gap-1.5 font-medium text-slate-500">
                          <ShieldCheck className="h-4 w-4 text-brand-300" /> 100% online, doorstep or hub
                        </span>
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={0.08} className="mt-6">
                    <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-[30px] font-bold leading-none text-brand-900">Sample report preview</h3>
                        <span className="rounded-full bg-brand-25 px-3 py-1.5 text-[11px] font-bold text-brand-400">
                          Illustrative data
                        </span>
                      </div>
                      <SampleReport tabId={tabId} />
                    </div>
                  </Reveal>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Booking form */}
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7 lg:sticky lg:top-44">
                {booking ? (
                  <div className="py-4 text-center">
                    <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime text-brand-900">
                      <CheckCircle2 className="h-8 w-8" />
                    </span>
                    <h3 className="mt-4 font-display text-[34px] font-bold leading-none text-brand-900">You’re booked!</h3>
                    <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-slate-500">
                      {booking.service.label} for <span className="font-bold text-brand-900">{booking.reg}</span> in{' '}
                      {booking.city}. Reference <span className="font-bold text-brand-900">{booking.ref}</span>. A Mynt expert
                      will call {form.phone} within 15 minutes.
                    </p>
                    <div className="mt-4 rounded-2xl bg-brand-25 px-4 py-3 text-[12px] font-semibold text-brand-400">
                      {booking.service.label} · {booking.service.price} · {booking.service.duration}
                    </div>
                    <button type="button" onClick={resetForm} className="btn-primary mt-5 w-full !py-3">
                      <RotateCcw className="h-4 w-4" /> Book another check
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submitBooking} noValidate>
                    <span className="eyebrow">Book a check</span>
                    <h3 className="mt-3 font-display text-[34px] font-bold leading-none text-brand-900">
                      Book your {selectedService.short === 'PDI' ? 'PDI' : selectedService.short.toLowerCase() + ' check'}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">
                      Certified engineers and verified databases. Pay after the slot is confirmed.
                    </p>

                    <div className="mt-5 space-y-3.5">
                      <div>
                        <label htmlFor="check-service" className={LABEL_CLASS}>
                          Service
                        </label>
                        <select
                          id="check-service"
                          value={form.service}
                          onChange={(e) => setField('service', e.target.value)}
                          className={INPUT_CLASS}
                        >
                          {CHECK_TABS.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.label} · {item.price}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="check-reg" className={LABEL_CLASS}>
                          Registration number or VIN
                        </label>
                        <input
                          id="check-reg"
                          type="text"
                          value={form.reg}
                          onChange={(e) => setField('reg', e.target.value.toUpperCase())}
                          placeholder="e.g. MH 02 AB 1234"
                          className={INPUT_CLASS}
                        />
                        {errors.reg && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.reg}</p>}
                      </div>
                      <div>
                        <label htmlFor="check-name" className={LABEL_CLASS}>
                          Full name
                        </label>
                        <input
                          id="check-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setField('name', e.target.value)}
                          placeholder="e.g. Ananya Sharma"
                          className={INPUT_CLASS}
                        />
                        {errors.name && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="check-phone" className={LABEL_CLASS}>
                          Mobile number
                        </label>
                        <input
                          id="check-phone"
                          type="tel"
                          inputMode="numeric"
                          value={form.phone}
                          onChange={(e) => setField('phone', e.target.value)}
                          placeholder="10-digit mobile number"
                          className={INPUT_CLASS}
                        />
                        {errors.phone && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.phone}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="check-city" className={LABEL_CLASS}>
                            City
                          </label>
                          <select id="check-city" value={form.city} onChange={(e) => setField('city', e.target.value)} className={INPUT_CLASS}>
                            {NEW_CITIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="check-date" className={LABEL_CLASS}>
                            Preferred date
                          </label>
                          <div className="relative">
                            <CalendarDays className="pointer-events-none absolute right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-slate-400 sm:block" />
                            <input
                              id="check-date"
                              type="date"
                              value={form.date}
                              onChange={(e) => setField('date', e.target.value)}
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-2xl bg-brand-25 px-4 py-3 text-[12.5px]">
                      <span className="font-medium text-slate-600">Total payable</span>
                      <span className="font-display text-[24px] font-bold leading-none text-brand-900">{selectedService.price}</span>
                    </div>

                    <button type="submit" className="btn-primary mt-4 w-full !py-3.5">
                      Confirm booking
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="mt-2.5 text-center text-[11px] text-slate-400">
                      No payment now. We’ll call to confirm your slot first.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
