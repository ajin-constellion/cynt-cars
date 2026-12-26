import { useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Car,
  Check,
  CheckCircle2,
  Gauge,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Tag,
  Wallet,
  Wrench,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { CITIES, SELL_BENEFITS, SELL_STEPS } from '../data/myntCarsData';
import {
  SELL_BRANDS,
  SELL_BRAND_BASE_PRICE,
  SELL_VARIANTS,
  SELL_YEARS,
  formatINR,
} from '../data/siteData';

const STEP_META = [
  { id: 'brand', label: 'Brand', icon: Car },
  { id: 'model', label: 'Model', icon: Tag },
  { id: 'year', label: 'Year', icon: CalendarDays },
  { id: 'variant', label: 'Variant', icon: Sparkles },
  { id: 'km', label: 'KM driven', icon: Gauge },
  { id: 'city', label: 'City', icon: MapPin },
];

const VARIANT_FACTORS = {
  'Base / LXi': 0.92,
  'Mid / VXi': 0.97,
  'Top / ZXi': 1.03,
  'Top+ / ZXi+': 1.08,
  'Automatic variant': 1.1,
};

const PAGE_COPY = {
  sell: {
    eyebrow: 'Sell with Mynt',
    title: 'Sell your car',
    highlight: 'in 24 hours',
    description:
      'Skip the endless calls and lowball offers. Get a fair, data-backed price for your car, a free doorstep inspection, and money in your bank account within 24 hours of saying yes.',
    crumb: 'Sell your car',
    resultTitle: 'Your instant price range',
    resultText: 'Based on 1.2 lakh+ live transactions and today’s demand in your city. Lock it in with a free inspection.',
    cta: 'Book free home inspection',
  },
  valuation: {
    eyebrow: 'Instant car valuation',
    title: 'Know your car’s',
    highlight: 'real value',
    description:
      'Find out what your car is really worth today in under 2 minutes. Our pricing engine checks live market demand and 1.2 lakh+ transactions to give you a fair, honest range.',
    crumb: 'Used car valuation',
    resultTitle: 'Your car’s market value',
    resultText: 'Prices move weekly with demand. Lock this range with a free doorstep inspection — the quote stays valid for 3 days.',
    cta: 'Lock my price with free inspection',
  },
  scrap: {
    eyebrow: 'End-of-life vehicles · RTO authorised',
    title: 'Scrap your car',
    highlight: 'the right way',
    description:
      'Retire your old car responsibly with an RTO-authorised scrapping partner. Get the best scrap value, a Certificate of Deposit and up to 25% off your next car purchase.',
    crumb: 'Scrap cars',
    resultTitle: 'Estimated scrap value',
    resultText: 'Based on vehicle weight, age and live scrap metal rates. Includes free pickup and Certificate of Deposit support.',
    cta: 'Book free pickup & inspection',
  },
};

const INPUT_CLASS =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[13px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100';
const LABEL_CLASS = 'mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400';

function kmFactor(km) {
  if (km >= 120000) return 0.64;
  if (km >= 100000) return 0.72;
  if (km >= 80000) return 0.8;
  if (km >= 60000) return 0.87;
  if (km >= 40000) return 0.94;
  if (km >= 20000) return 1.0;
  return 1.06;
}

function calcPrice({ mode, brand, year, variant, km }) {
  const base = SELL_BRAND_BASE_PRICE[brand] ?? 7;
  const age = year ? Math.max(0.35, 1 - (2026 - year) * 0.07) : 0.8;
  if (mode === 'scrap') {
    const mid = Math.max(28000, base * 100000 * 0.042 * (1 + (2026 - (year || 2016)) * 0.025));
    return { low: Math.round((mid * 0.88) / 500) * 500, high: Math.round((mid * 1.14) / 500) * 500, unit: 'inr' };
  }
  const mid = base * age * (VARIANT_FACTORS[variant] ?? 1) * kmFactor(km);
  return { low: Math.max(0.6, mid * 0.93), high: mid * 1.07, unit: 'lakh' };
}

function OptionButton({ active, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3.5 text-left text-[13.5px] font-semibold transition ${
        active
          ? 'border-brand-300 bg-brand-300 text-white shadow-pill'
          : 'border-slate-200 bg-white text-brand-900 hover:border-brand-300 hover:bg-brand-25'
      } ${className}`}
    >
      {children}
      {active && <Check className="h-4 w-4 shrink-0" strokeWidth={3} />}
    </button>
  );
}

export default function SellCarPage() {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const { notify, addOrder, city: globalCity, setCity: setGlobalCity } = useApp();

  const mode = pathname.startsWith('/scrap-cars') ? 'scrap' : pathname.startsWith('/used-car-valuation') ? 'valuation' : 'sell';
  const copy = PAGE_COPY[mode];
  const brandFromUrl = searchParams.get('brand') || '';
  const initialBrand = SELL_BRANDS[brandFromUrl] ? brandFromUrl : '';

  const [step, setStep] = useState(0);
  const [brand, setBrand] = useState(initialBrand);
  const [model, setModel] = useState('');
  const [year, setYear] = useState(null);
  const [variant, setVariant] = useState('');
  const [km, setKm] = useState(32000);
  const [city, setCity] = useState(globalCity || '');
  const [form, setForm] = useState({ name: '', phone: '', pincode: '', date: '' });
  const [errors, setErrors] = useState({});
  const [bookingRef, setBookingRef] = useState('');

  // Keep the selected city in sync with the Header city
  useEffect(() => {
    if (globalCity) setCity(globalCity);
  }, [globalCity]);

  // Reset the wizard when navigating between sell / valuation / scrap or brand deep links
  useEffect(() => {
    setStep(0);
    setBrand(initialBrand);
    setModel('');
    setYear(null);
    setVariant('');
    setKm(32000);
    setCity(globalCity || '');
    setForm({ name: '', phone: '', pincode: '', date: '' });
    setErrors({});
    setBookingRef('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, brandFromUrl]);

  const models = brand ? SELL_BRANDS[brand] ?? [] : [];

  const canContinue = useMemo(() => {
    if (step === 0) return Boolean(brand);
    if (step === 1) return Boolean(model);
    if (step === 2) return Boolean(year);
    if (step === 3) return Boolean(variant);
    if (step === 4) return true;
    if (step === 5) return Boolean(city);
    return false;
  }, [step, brand, model, year, variant, city]);

  const price = useMemo(
    () => calcPrice({ mode, brand: brand || 'Others', year, variant: variant || 'Mid / VXi', km }),
    [mode, brand, year, variant, km],
  );

  const goNext = () => {
    if (!canContinue) return;
    setStep((s) => Math.min(s + 1, STEP_META.length));
    document.getElementById('sell-wizard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const goBack = () => {
    setStep((s) => Math.max(s - 1, 0));
    document.getElementById('sell-wizard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const restart = () => {
    setStep(0);
    setBrand(initialBrand);
    setModel('');
    setYear(null);
    setVariant('');
    setKm(32000);
    setCity(globalCity || '');
    setForm({ name: '', phone: '', pincode: '', date: '' });
    setErrors({});
    setBookingRef('');
  };

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const submitBooking = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length !== 10) nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    if (!/^\d{6}$/.test(form.pincode.trim())) nextErrors.pincode = 'Enter a valid 6-digit pin code.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const ref = `MYNT-${mode === 'scrap' ? 'SCR' : 'SELL'}-${Math.floor(10000 + Math.random() * 89999)}`;
    setBookingRef(ref);
    addOrder?.({
      id: ref,
      type: mode === 'scrap' ? 'scrap-pickup' : 'inspection',
      title:
        mode === 'scrap'
          ? `Scrap pickup · ${year} ${brand} ${model}`
          : `Free inspection · ${year} ${brand} ${model}`,
      subtitle: `${city} · ${Number(km).toLocaleString('en-IN')} km · Pin ${form.pincode}`,
      amount: 0,
      status: 'Booked',
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    });
    notify?.(`Inspection booked — reference ${ref}. A Mynt expert will call you within 15 minutes.`);
  };

  const priceDisplay =
    price.unit === 'inr'
      ? `${formatINR(price.low)} – ${formatINR(price.high)}`
      : `₹${price.low.toFixed(2)} L – ₹${price.high.toFixed(2)} L`;

  const isResult = step === STEP_META.length;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        highlight={copy.highlight}
        description={copy.description}
        breadcrumb={[{ label: copy.crumb }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-lime">Why sellers choose Mynt</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ['₹1,200 Cr+', 'paid to sellers'],
                ['24 hrs', 'to payment'],
                ['1.2 Lakh+', 'cars sold'],
                ['10,000+', 'pin codes served'],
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
          <Sparkles className="h-4 w-4" />
          Up to ₹35,000 extra this week
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white ring-1 ring-inset ring-white/20">
          <ShieldCheck className="h-4 w-4 text-lime" />
          Free RC transfer · Instant payment
        </span>
      </PageHero>

      <section id="sell-wizard" className="scroll-mt-32 bg-[#F7F7FF] py-10 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[1.45fr_0.55fr]">
            {/* Wizard card */}
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-card">
                {/* Progress header */}
                <div className="border-b border-slate-100 px-5 py-5 sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">
                        {isResult ? 'Done — here’s your price' : `Step ${step + 1} of ${STEP_META.length}`}
                      </p>
                      <h2 className="mt-1 font-display text-[32px] font-bold leading-none text-brand-900 sm:text-[38px]">
                        {isResult
                          ? copy.resultTitle
                          : step === 0
                            ? 'Select your car brand'
                            : step === 1
                              ? 'Choose your model'
                              : step === 2
                                ? 'Registration year'
                                : step === 3
                                  ? 'Pick your variant'
                                  : step === 4
                                    ? 'How much have you driven?'
                                    : 'Where is your car right now?'}
                      </h2>
                    </div>
                    {step > 0 && !bookingRef && (
                      <button
                        type="button"
                        onClick={goBack}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-[12.5px] font-semibold text-slate-600 transition hover:border-brand-300 hover:text-brand-400"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" /> Back
                      </button>
                    )}
                  </div>

                  {/* Step pills */}
                  <div className="scrollbar-none mt-5 flex gap-2 overflow-x-auto pb-1">
                    {STEP_META.map((meta, index) => {
                      const Icon = meta.icon;
                      const done = index < step;
                      const current = index === step;
                      return (
                        <div
                          key={meta.id}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition ${
                            current
                              ? 'bg-brand-300 text-white shadow-pill'
                              : done
                                ? 'bg-[#F3FCE4] text-lime-600'
                                : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <Icon className="h-3.5 w-3.5" />}
                          {meta.label}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-brand-25">
                    <motion.div
                      className="h-full rounded-full bg-brand-300"
                      initial={false}
                      animate={{ width: `${(Math.min(step + 1, STEP_META.length) / STEP_META.length) * 100}%` }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>

                {/* Step body */}
                <div className="px-5 py-6 sm:px-8 sm:py-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {step === 0 && (
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          {Object.keys(SELL_BRANDS).map((b) => (
                            <OptionButton
                              key={b}
                              active={brand === b}
                              onClick={() => {
                                setBrand(b);
                                setModel('');
                              }}
                              className="!px-3.5 !py-4"
                            >
                              <span className="flex items-center gap-2.5">
                                <span
                                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-[16px] font-bold ${
                                    brand === b ? 'bg-white/20 text-white' : 'bg-brand-25 text-brand-400'
                                  }`}
                                >
                                  {b === 'Others' ? '++' : b.slice(0, 2).toUpperCase()}
                                </span>
                                <span className="text-[13px] leading-tight">{b}</span>
                              </span>
                            </OptionButton>
                          ))}
                        </div>
                      )}

                      {step === 1 && (
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          {models.map((m) => (
                            <OptionButton key={m} active={model === m} onClick={() => setModel(m)}>
                              {m}
                            </OptionButton>
                          ))}
                        </div>
                      )}

                      {step === 2 && (
                        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                          {SELL_YEARS.map((y) => (
                            <OptionButton
                              key={y}
                              active={year === y}
                              onClick={() => setYear(y)}
                              className="justify-center !px-3 font-display !text-[20px] font-bold"
                            >
                              {y}
                            </OptionButton>
                          ))}
                        </div>
                      )}

                      {step === 3 && (
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {SELL_VARIANTS.map((v) => (
                            <OptionButton key={v} active={variant === v} onClick={() => setVariant(v)}>
                              {v}
                            </OptionButton>
                          ))}
                        </div>
                      )}

                      {step === 4 && (
                        <div>
                          <div className="rounded-3xl bg-brand-25/70 p-5 text-center sm:p-7">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                              Odometer reading
                            </p>
                            <p className="mt-2 font-display text-[56px] font-bold leading-none text-brand-900 sm:text-[68px]">
                              {Number(km).toLocaleString('en-IN')}
                              <span className="ml-1 text-[22px] font-medium text-slate-400">km</span>
                            </p>
                            <input
                              type="range"
                              min="0"
                              max="150000"
                              step="1000"
                              value={km}
                              onChange={(e) => setKm(Number(e.target.value))}
                              aria-label="Kilometres driven"
                              className="mt-6 h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-200 accent-brand-300"
                            />
                            <div className="mt-1.5 flex justify-between text-[11px] font-semibold text-slate-400">
                              <span>0 km</span>
                              <span>75,000 km</span>
                              <span>1,50,000 km</span>
                            </div>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {[10000, 20000, 40000, 60000, 80000, 100000].map((preset) => (
                              <button
                                key={preset}
                                type="button"
                                onClick={() => setKm(preset)}
                                className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition ${
                                  km === preset
                                    ? 'border-brand-300 bg-brand-300 text-white'
                                    : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-400'
                                }`}
                              >
                                {preset.toLocaleString('en-IN')} km
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {step === 5 && (
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          {CITIES.map((c) => (
                            <OptionButton
                              key={c.name}
                              active={city === c.name}
                              onClick={() => {
                                setCity(c.name);
                                setGlobalCity?.(c.name, { silent: true });
                              }}
                            >
                              <span className="flex items-center gap-2">
                                <MapPin className={`h-4 w-4 shrink-0 ${city === c.name ? 'text-white' : 'text-brand-300'}`} />
                                <span className="text-[13px]">{c.name}</span>
                              </span>
                            </OptionButton>
                          ))}
                        </div>
                      )}

                      {isResult && (
                        <div>
                          <div className="relative overflow-hidden rounded-3xl bg-brand-900 p-6 text-white sm:p-8">
                            <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-lime/25 blur-3xl" aria-hidden="true" />
                            <div className="relative">
                              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
                                <Sparkles className="h-3.5 w-3.5" />
                                {year} {brand} {model}
                              </p>
                              <p className="mt-3 font-display text-[46px] font-bold leading-none text-white sm:text-[60px]">
                                {priceDisplay}
                              </p>
                              <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/70">{copy.resultText}</p>

                              <div className="mt-5 flex flex-wrap gap-2 text-[11.5px] font-semibold">
                                {[variant, `${Number(km).toLocaleString('en-IN')} km`, city].map((item) => (
                                  <span key={item} className="rounded-full bg-white/10 px-3 py-1.5 text-white ring-1 ring-inset ring-white/15">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {bookingRef ? (
                            <div className="mt-5 rounded-3xl border border-lime-500/40 bg-[#F3FCE4] p-6 text-center">
                              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-lime text-brand-900">
                                <CheckCircle2 className="h-7 w-7" />
                              </span>
                              <h3 className="mt-4 font-display text-[34px] font-bold leading-none text-brand-900">
                                {mode === 'scrap' ? 'Pickup scheduled!' : 'Inspection booked!'}
                              </h3>
                              <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-slate-600">
                                Reference <span className="font-bold text-brand-900">{bookingRef}</span>. A Mynt expert will
                                call <span className="font-semibold text-brand-900">{form.phone}</span> within 15 minutes to
                                confirm your free {mode === 'scrap' ? 'pickup' : 'doorstep inspection'} at {form.pincode}.
                              </p>
                              <div className="mt-5 flex flex-wrap justify-center gap-2">
                                <button type="button" onClick={restart} className="btn-ghost !px-6">
                                  <RotateCcw className="h-4 w-4" /> Get another quote
                                </button>
                                <button
                                  type="button"
                                  onClick={() => notify?.('Our team will call you shortly. You can also track your inspection from the Orders icon.')}
                                  className="btn-primary !px-6"
                                >
                                  What happens next?
                                </button>
                              </div>
                            </div>
                          ) : (
                            <form onSubmit={submitBooking} noValidate className="mt-6 rounded-3xl border border-brand-100 bg-white p-5 sm:p-6">
                              <div className="flex items-center gap-3">
                                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                                  <Wrench className="h-5 w-5" />
                                </span>
                                <div>
                                  <h3 className="font-display text-[28px] font-bold leading-none text-brand-900">
                                    {copy.cta}
                                  </h3>
                                  <p className="mt-1 text-[12px] font-medium text-slate-500">
                                    Takes 30 minutes at your doorstep · zero charges · no obligation to sell
                                  </p>
                                </div>
                              </div>

                              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                                <div>
                                  <label htmlFor="sell-name" className={LABEL_CLASS}>
                                    Full name
                                  </label>
                                  <input
                                    id="sell-name"
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => setField('name', e.target.value)}
                                    placeholder="e.g. Priya Nair"
                                    className={INPUT_CLASS}
                                  />
                                  {errors.name && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.name}</p>}
                                </div>
                                <div>
                                  <label htmlFor="sell-phone" className={LABEL_CLASS}>
                                    Mobile number
                                  </label>
                                  <input
                                    id="sell-phone"
                                    type="tel"
                                    inputMode="numeric"
                                    value={form.phone}
                                    onChange={(e) => setField('phone', e.target.value)}
                                    placeholder="10-digit mobile number"
                                    className={INPUT_CLASS}
                                  />
                                  {errors.phone && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.phone}</p>}
                                </div>
                                <div>
                                  <label htmlFor="sell-pincode" className={LABEL_CLASS}>
                                    Pin code
                                  </label>
                                  <input
                                    id="sell-pincode"
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={6}
                                    value={form.pincode}
                                    onChange={(e) => setField('pincode', e.target.value.replace(/\D/g, ''))}
                                    placeholder="e.g. 400069"
                                    className={INPUT_CLASS}
                                  />
                                  {errors.pincode && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.pincode}</p>}
                                </div>
                                <div>
                                  <label htmlFor="sell-date" className={LABEL_CLASS}>
                                    Preferred date (optional)
                                  </label>
                                  <input
                                    id="sell-date"
                                    type="date"
                                    value={form.date}
                                    onChange={(e) => setField('date', e.target.value)}
                                    className={INPUT_CLASS}
                                  />
                                </div>
                              </div>

                              <button type="submit" className="btn-primary mt-5 w-full !py-3.5">
                                {copy.cta}
                                <ArrowRight className="h-4 w-4" />
                              </button>
                              <p className="mt-2.5 text-center text-[11px] text-slate-400">
                                By booking you agree to be contacted by Mynt Cars about this inspection.
                              </p>
                            </form>
                          )}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {!isResult && (
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-dashed border-slate-200 pt-5">
                      <button
                        type="button"
                        onClick={goBack}
                        disabled={step === 0}
                        className="btn-ghost !px-5 !py-2.5 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        disabled={!canContinue}
                        className="btn-primary !px-7 !py-2.5 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {step === 5 ? 'Show my price' : 'Continue'}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Sidebar */}
            <Reveal delay={0.1}>
              <div className="space-y-4 lg:sticky lg:top-44">
                <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card">
                  <span className="eyebrow">Your selection</span>
                  <dl className="mt-4 space-y-2.5 text-[12.5px]">
                    {[
                      ['Brand', brand || '—'],
                      ['Model', model || '—'],
                      ['Year', year || '—'],
                      ['Variant', variant || '—'],
                      ['KM driven', `${Number(km).toLocaleString('en-IN')} km`],
                      ['City', city || '—'],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between gap-3 border-b border-dashed border-slate-100 pb-2 last:border-0 last:pb-0">
                        <dt className="font-medium text-slate-500">{label}</dt>
                        <dd className="text-right font-bold text-brand-900">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={restart}
                      className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-400 transition hover:text-brand-300"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Start over
                    </button>
                  )}
                </div>

                <div className="rounded-3xl bg-brand-25 p-5">
                  <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">
                    <BadgeCheck className="h-4 w-4" /> Included with every sale
                  </p>
                  <ul className="mt-4 space-y-3">
                    {SELL_BENEFITS.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-[12.5px] font-medium text-brand-900">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-brand-900">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-brand-100 bg-white p-5">
                  <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    <Wallet className="h-4 w-4 text-brand-400" /> How selling works
                  </p>
                  <ol className="mt-4 space-y-3">
                    {SELL_STEPS.map((item) => (
                      <li key={item.id} className="flex items-start gap-3">
                        <span className="font-display text-[20px] font-bold leading-none text-brand-300">{item.step}</span>
                        <span>
                          <span className="block text-[13px] font-bold text-brand-900">{item.title}</span>
                          <span className="mt-0.5 block text-[11.5px] leading-relaxed text-slate-500">{item.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
