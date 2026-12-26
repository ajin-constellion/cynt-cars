import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Car,
  CheckCircle2,
  Fuel,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import Reveal from '../components/Reveal';
import Modal from '../components/Modal';
import { useApp } from '../context/AppContext';
import {
  BIKE_BODY_TYPES,
  BIKE_BRANDS,
  CITY_ONROAD_FACTORS,
  NEW_BIKES,
  NEW_BODY_TYPES,
  NEW_BRANDS,
  NEW_CARS,
  NEW_CITIES,
  formatINR,
  formatLakh,
} from '../data/siteData';

const FILTER_CHIPS = [{ key: '', label: 'All cars' }, { key: 'launched', label: 'Just launched' }, { key: 'upcoming', label: 'Upcoming' }];

export function estimateOnRoad(priceLakh, cityName) {
  const factor = CITY_ONROAD_FACTORS[cityName] ?? 1.15;
  const exShowroom = priceLakh * 100000;
  const total = exShowroom * factor;
  const insurance = Math.round(exShowroom * 0.032);
  const other = 2500;
  const rto = Math.round(total - exShowroom - insurance - other);
  return { exShowroom: Math.round(exShowroom), rto, insurance, other, total: Math.round(total) };
}

const INPUT_CLASS =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[13px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100';
const LABEL_CLASS = 'mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400';

function EnquiryModal({ enquiry, onClose, city, notify, addOrder }) {
  const open = Boolean(enquiry);
  const car = enquiry?.car;
  const mode = enquiry?.mode ?? 'price';
  const [form, setForm] = useState({ name: '', phone: '', city, date: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [ref, setRef] = useState('');

  useEffect(() => {
    if (open) {
      setForm({ name: '', phone: '', city, date: '' });
      setErrors({});
      setSubmitted(false);
      setRef('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, car?.id, mode]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length !== 10) nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    if (!form.city) nextErrors.city = 'Please choose a city.';
    if (mode === 'drive' && !form.date) nextErrors.date = 'Pick a preferred date for your test drive.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const bookingRef = `MYNT-${mode === 'drive' ? 'TD' : 'OR'}-${String(car.id).replace(/[^a-z0-9]/gi, '').slice(0, 4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setRef(bookingRef);
    setSubmitted(true);
    addOrder?.({
      id: bookingRef,
      type: mode === 'drive' ? 'test-drive' : 'quote',
      title: mode === 'drive' ? `Test drive · ${car.name}` : `On-road quote · ${car.name}`,
      subtitle: `${form.city}${mode === 'drive' && form.date ? ` · ${form.date}` : ''} · ${bookingRef}`,
      amount: 0,
      status: mode === 'drive' ? 'Requested' : 'Shared',
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    });
    notify?.(
      mode === 'drive'
        ? `Test drive requested for ${car.name} — ref ${bookingRef}. We'll call you within 10 minutes.`
        : `On-road price quote for ${car.name} sent — ref ${bookingRef}.`,
    );
  };

  if (!car) return <Modal open={false} onClose={onClose} />;

  const estimate = estimateOnRoad(car.price, form.city || city);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === 'drive' ? 'Book a test drive' : 'Get your on-road price'}
      subtitle={`${car.name} · ${formatLakh(car.price)} ex-showroom`}
      maxWidth="max-w-xl"
    >
      {submitted ? (
        <div className="text-center">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-lime text-brand-900">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h4 className="mt-4 font-display text-[30px] font-bold leading-none text-brand-900">
            {mode === 'drive' ? 'Test drive requested!' : 'Your quote is ready!'}
          </h4>
          <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-slate-500">
            {mode === 'drive'
              ? `We’ve blocked a ${car.name} test drive slot in ${form.city}. A Mynt expert will call ${form.phone} within 10 minutes to confirm.`
              : `We’ve shared the detailed on-road breakup for ${form.city} on WhatsApp and SMS. A Mynt advisor will call ${form.phone} shortly.`}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-25 px-4 py-2 text-[12.5px] font-bold text-brand-400">
            Reference <span className="text-brand-900">{ref}</span>
          </p>
          <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
            <button type="button" onClick={onClose} className="btn-primary !px-8">
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="rounded-2xl bg-brand-25/70 p-4">
            <p className="flex items-center justify-between text-[12px] font-semibold text-brand-400">
              <span>Estimated on-road price in {form.city || city}</span>
              <MapPin className="h-3.5 w-3.5" />
            </p>
            <p className="mt-1 font-display text-[34px] font-bold leading-none text-brand-900">
              {formatINR(estimate.total)}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11.5px] text-slate-600">
              <span className="flex justify-between gap-2">
                <span>Ex-showroom</span>
                <span className="font-semibold text-brand-900">{formatINR(estimate.exShowroom)}</span>
              </span>
              <span className="flex justify-between gap-2">
                <span>RTO &amp; registration</span>
                <span className="font-semibold text-brand-900">{formatINR(estimate.rto)}</span>
              </span>
              <span className="flex justify-between gap-2">
                <span>Insurance (est.)</span>
                <span className="font-semibold text-brand-900">{formatINR(estimate.insurance)}</span>
              </span>
              <span className="flex justify-between gap-2">
                <span>Registration &amp; FASTag</span>
                <span className="font-semibold text-brand-900">{formatINR(estimate.other)}</span>
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-3.5">
            <div>
              <label htmlFor="enq-name" className={LABEL_CLASS}>
                Full name
              </label>
              <input
                id="enq-name"
                type="text"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className={INPUT_CLASS}
              />
              {errors.name && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.name}</p>}
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="enq-phone" className={LABEL_CLASS}>
                  Mobile number
                </label>
                <input
                  id="enq-phone"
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
                <label htmlFor="enq-city" className={LABEL_CLASS}>
                  City
                </label>
                <select id="enq-city" value={form.city} onChange={(e) => setField('city', e.target.value)} className={INPUT_CLASS}>
                  {NEW_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.city && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.city}</p>}
              </div>
            </div>
            {mode === 'drive' && (
              <div>
                <label htmlFor="enq-date" className={LABEL_CLASS}>
                  Preferred test drive date
                </label>
                <input
                  id="enq-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setField('date', e.target.value)}
                  className={INPUT_CLASS}
                />
                {errors.date && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.date}</p>}
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary mt-5 w-full !py-3.5">
            {mode === 'drive' ? 'Confirm test drive' : 'Send me the on-road price'}
            <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-2.5 text-center text-[11px] text-slate-400">
            No spam. A Mynt expert calls once to confirm your slot and share offers.
          </p>
        </form>
      )}
    </Modal>
  );
}

export default function NewCarsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { city, setCity, notify, addOrder } = useApp();
  const [enquiry, setEnquiry] = useState(null);

  const isBikes = searchParams.get('type') === 'bikes';
  const body = searchParams.get('body') || '';
  const brand = searchParams.get('brand') || '';
  const fuel = searchParams.get('fuel') || '';
  const filter = searchParams.get('filter') || '';
  const q = searchParams.get('q') || '';

  const allModels = isBikes ? NEW_BIKES : NEW_CARS;
  const brandOptions = isBikes ? BIKE_BRANDS : NEW_BRANDS;
  const bodyOptions = isBikes ? BIKE_BODY_TYPES : NEW_BODY_TYPES;

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    const next = new URLSearchParams();
    if (isBikes) next.set('type', 'bikes');
    setSearchParams(next, { replace: true });
  };

  const switchType = (nextType) => {
    const next = new URLSearchParams();
    if (nextType === 'bikes') next.set('type', 'bikes');
    setSearchParams(next, { replace: true });
  };

  const filteredCars = useMemo(() => {
    return allModels.filter((car) => {
      if (body && car.body !== body) return false;
      if (brand && car.brand !== brand) return false;
      if (fuel && car.fuel !== fuel) return false;
      if (filter && car.launch !== filter) return false;
      if (q) {
        const hay = `${car.name} ${car.brand} ${car.fuel} ${car.body} ${car.meta}`.toLowerCase();
        if (!hay.includes(q.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [allModels, body, brand, fuel, filter, q]);

  const activeChips = [
    isBikes && { key: 'type', label: 'Bikes' },
    filter && { key: 'filter', label: filter === 'upcoming' ? 'Upcoming' : 'Just launched' },
    body && { key: 'body', label: `Body: ${body}` },
    brand && { key: 'brand', label: `Brand: ${brand}` },
    fuel && { key: 'fuel', label: `Fuel: ${fuel}` },
    q && { key: 'q', label: `Search: “${q}”` },
  ].filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={isBikes ? 'New bike showroom · 2026' : 'New car showroom · 2026'}
        title="Find your next"
        highlight={isBikes ? 'new bike' : 'new car'}
        description={
          isBikes
            ? 'Explore the newest two-wheelers — Hero Splendor, Honda Shine, Bajaj Pulsar, TVS Apache, Royal Enfield Classic, electric scooters and more. Compare on-road prices for your city and book a test ride in minutes.'
            : 'Explore the newest launches — Tata Curvv, Sierra, Harrier, Land Rover Defender, Range Rover, Mahindra XEV 9S and more. Compare on-road prices for your city and book a test drive in minutes.'
        }
        breadcrumb={[{ label: isBikes ? 'New bikes' : 'New cars' }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <Car className="h-3.5 w-3.5" /> On-road price estimator
            </p>
            <label htmlFor="hero-city" className="mt-4 block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">
              Your city
            </label>
            <select
              id="hero-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-label="Your city"
              className="mt-1.5 h-11 w-full rounded-xl border border-white/20 bg-white px-3 text-[13px] font-semibold text-brand-900 outline-none focus:border-lime"
            >
              {NEW_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <p className="mt-3 text-[12px] leading-relaxed text-white/70">
              Includes RTO, registration, insurance and FASTag estimates for <span className="font-semibold text-white">{city}</span>.
            </p>
          </div>
        }
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12.5px] font-bold text-brand-900">
          <Sparkles className="h-4 w-4" />
          {allModels.length} models · on-road prices for {NEW_CITIES.length} cities
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white ring-1 ring-inset ring-white/20">
          <BadgeCheck className="h-4 w-4 text-lime" />
          Exchange bonus up to ₹25,000
        </span>
      </PageHero>

      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          {/* Filter bar */}
          <Reveal>
            <div className="rounded-3xl border border-brand-100 bg-[#F7F7FF] p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-4">
                <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-brand-100" role="tablist" aria-label="Vehicle type">
                  {[
                    { key: 'cars', label: 'Cars' },
                    { key: 'bikes', label: 'Bikes' },
                  ].map((tab) => {
                    const active = (tab.key === 'bikes') === isBikes;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => switchType(tab.key)}
                        className={`rounded-full px-5 py-2 text-[12.5px] font-bold transition ${
                          active ? 'bg-brand-300 text-white shadow-pill' : 'text-brand-400 hover:text-brand-300'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[12px] font-medium text-slate-500">
                  Showing <span className="font-bold text-brand-900">{allModels.length}</span>{' '}
                  {isBikes ? 'two-wheelers' : 'cars'} · on-road prices for{' '}
                  <span className="font-bold text-brand-900">{city}</span>
                </p>
              </div>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className={LABEL_CLASS}>Browse by</p>
                  <div className="flex flex-wrap gap-2">
                    {FILTER_CHIPS.map((chip) => {
                      const active = filter === chip.key;
                      return (
                        <button
                          key={chip.key || 'all'}
                          type="button"
                          onClick={() => updateParam('filter', chip.key)}
                          aria-pressed={active}
                          className={`rounded-full border px-4 py-2 text-[12.5px] font-semibold transition ${
                            active
                              ? 'border-brand-300 bg-brand-300 text-white shadow-pill'
                              : 'border-slate-200 bg-white text-brand-900/75 hover:border-brand-300 hover:text-brand-400'
                          }`}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:max-w-[640px] lg:grid-cols-4">
                  <div className="relative sm:col-span-2 lg:col-span-1">
                    <label htmlFor="new-q" className={LABEL_CLASS}>
                      Search
                    </label>
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
                      <input
                        id="new-q"
                        type="search"
                        value={q}
                        onChange={(e) => updateParam('q', e.target.value)}
                        placeholder="Curvv, Defender…"
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-[13px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="new-brand" className={LABEL_CLASS}>
                      Brand
                    </label>
                    <select
                      id="new-brand"
                      value={brand}
                      onChange={(e) => updateParam('brand', e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] font-medium text-brand-900 outline-none focus:border-brand-300"
                    >
                      <option value="">All brands</option>
                      {brandOptions.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="new-body" className={LABEL_CLASS}>
                      Body type
                    </label>
                    <select
                      id="new-body"
                      value={body}
                      onChange={(e) => updateParam('body', e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] font-medium text-brand-900 outline-none focus:border-brand-300"
                    >
                      <option value="">All body types</option>
                      {bodyOptions.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="new-fuel" className={LABEL_CLASS}>
                      Fuel
                    </label>
                    <select
                      id="new-fuel"
                      value={fuel}
                      onChange={(e) => updateParam('fuel', e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] font-medium text-brand-900 outline-none focus:border-brand-300"
                    >
                      <option value="">All fuels</option>
                      {['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'].map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-slate-200 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Active</span>
                  {activeChips.length === 0 ? (
                    <span className="text-[12px] font-medium text-slate-500">
                      {isBikes ? 'All new bikes' : 'All new cars'}
                    </span>
                  ) : (
                    activeChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={() => updateParam(chip.key, '')}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-400 shadow-sm ring-1 ring-brand-100 transition hover:bg-brand-300 hover:text-white"
                      >
                        {chip.label}
                        ×
                      </button>
                    ))
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-brand-300" />
                    On-road prices for <span className="font-bold text-brand-900">{city}</span>
                  </span>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-400 transition hover:text-brand-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Grid */}
          <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="section-title !text-[36px] sm:!text-[42px]">
                {isBikes
                  ? city === 'Mumbai'
                    ? 'New bikes showroom'
                    : `New bikes in ${city}`
                  : city === 'Mumbai'
                    ? 'New cars showroom'
                    : `New cars in ${city}`}
              </h2>
              <p className="mt-2 text-[13px] font-medium text-slate-500">
                Showing <span className="font-bold text-brand-900">{filteredCars.length}</span> of {allModels.length}{' '}
                {isBikes ? 'bikes' : 'models'} · prices are indicative and include estimated RTO &amp; insurance
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="city-select" className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                City
              </label>
              <select
                id="city-select"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-10 rounded-full border border-brand-200 bg-white px-4 text-[12.5px] font-semibold text-brand-900 outline-none focus:border-brand-300"
              >
                {NEW_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredCars.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-brand-200 bg-brand-25/40 px-6 py-14 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-400">
                <Car className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-[30px] font-bold text-brand-900">
                No new {isBikes ? 'bikes' : 'cars'} match these filters
              </h3>
              <p className="mx-auto mt-2 max-w-md text-[13.5px] text-slate-500">
                Try clearing the brand or fuel filter — new launches are added to the showroom every month.
              </p>
              <button type="button" onClick={clearFilters} className="btn-primary mt-5">
                <RotateCcw className="h-4 w-4" /> Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCars.map((car, index) => {
                const estimate = estimateOnRoad(car.price, city);
                return (
                  <Reveal key={car.id} delay={(index % 6) * 0.04} className="h-full">
                    <motion.article
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${car.name} offers`}
                      onClick={() => setEnquiry({ car, mode: 'price' })}
                      onKeyDown={(e) => {
                        if (e.target !== e.currentTarget) return;
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setEnquiry({ car, mode: 'price' });
                        }
                      }}
                      whileHover={{ y: -6 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                      className="card-lift group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-brand-100/70 bg-white shadow-card"
                    >
                      <div className="relative">
                        <SafeImage
                          src={car.image}
                          alt={car.name}
                          className="h-[190px] w-full"
                          imgClassName="transition-transform duration-700 group-hover:scale-[1.06]"
                          fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/50 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-brand-400 shadow-sm backdrop-blur">
                          <BadgeCheck className="h-3.5 w-3.5 text-brand-300" />
                          {car.brand}
                        </span>
                        <span
                          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wide shadow-sm ${
                            car.launch === 'upcoming' ? 'bg-brand-900 text-lime' : 'bg-lime text-brand-900'
                          }`}
                        >
                          {car.launch === 'upcoming' ? 'Upcoming' : car.badge}
                        </span>
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-brand-900/70 px-2.5 py-1 text-[10.5px] font-semibold text-white backdrop-blur">
                          {car.fuel === 'Electric' ? <Zap className="h-3 w-3 text-lime" /> : <Fuel className="h-3 w-3 text-lime" />}
                          {car.fuel}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="text-[17px] font-bold leading-snug text-brand-900">{car.name}</h3>
                        <p className="mt-1 text-[11.5px] font-medium leading-snug text-slate-500">{car.meta}</p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {car.specs.map((spec) => (
                            <span key={spec} className="rounded-lg bg-brand-25 px-2 py-1 text-[10.5px] font-semibold text-brand-400">
                              {spec}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 flex-1 border-t border-dashed border-slate-200 pt-3.5">
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                                Ex-showroom
                              </p>
                              <p className="mt-0.5 font-display text-[30px] font-bold leading-none text-brand-900">
                                {formatLakh(car.price)}
                                <span className="ml-1 text-[11px] font-medium text-slate-400">onwards</span>
                              </p>
                            </div>
                            <span className="rounded-xl bg-[#F3FCE4] px-2.5 py-1.5 text-right text-[10.5px] font-semibold leading-tight text-lime-600">
                              On-road in {city.split(' ')[0]}
                              <span className="block text-[13px] font-bold text-brand-900">{formatINR(estimate.total)}</span>
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEnquiry({ car, mode: 'price' });
                            }}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-300 px-3 py-2.5 text-[11.5px] font-bold text-white transition hover:bg-brand-400"
                          >
                            On-road price
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEnquiry({ car, mode: 'drive' });
                            }}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3 py-2.5 text-[11.5px] font-bold text-brand-400 transition hover:border-brand-300 hover:bg-brand-25"
                          >
                            <CalendarDays className="h-3.5 w-3.5" />
                            Test drive
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* On-road price estimator table */}
          <Reveal className="mt-12">
            <div className="overflow-hidden rounded-3xl border border-brand-100 bg-[#F7F7FF]">
              <div className="flex flex-col gap-3 border-b border-brand-100 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <span className="eyebrow">On-road price estimator</span>
                  <h3 className="mt-2 font-display text-[32px] font-bold leading-none text-brand-900">
                    What you’ll pay in <span className="text-brand-300">{city}</span>
                  </h3>
                </div>
                <p className="max-w-sm text-[12.5px] leading-relaxed text-slate-500">
                  Estimates include ex-showroom price, RTO &amp; registration, insurance and FASTag/registration charges.
                  Final prices vary slightly by variant and RTO.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-[12.5px]">
                  <thead>
                    <tr className="text-[10.5px] uppercase tracking-[0.12em] text-slate-400">
                      <th className="px-5 py-3 font-bold sm:px-7">Model</th>
                      <th className="px-4 py-3 font-bold">Fuel / body</th>
                      <th className="px-4 py-3 font-bold">Ex-showroom</th>
                      <th className="px-4 py-3 font-bold">RTO + insurance</th>
                      <th className="px-5 py-3 font-bold sm:px-7">Est. on-road</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100/70 bg-white/60">
                    {filteredCars.slice(0, 6).map((car) => {
                      const est = estimateOnRoad(car.price, city);
                      return (
                        <tr key={car.id}>
                          <td className="px-5 py-3.5 font-bold text-brand-900 sm:px-7">{car.name}</td>
                          <td className="px-4 py-3.5 text-slate-500">
                            {car.fuel} · {car.body}
                          </td>
                          <td className="px-4 py-3.5 font-semibold text-brand-900">{formatLakh(car.price)}</td>
                          <td className="px-4 py-3.5 text-slate-500">{formatINR(est.rto + est.insurance + est.other)}</td>
                          <td className="px-5 py-3.5 font-display text-[20px] font-bold text-brand-400 sm:px-7">
                            {formatINR(est.total)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <EnquiryModal
        enquiry={enquiry}
        onClose={() => setEnquiry(null)}
        city={city}
        notify={notify}
        addOrder={addOrder}
      />
    </>
  );
}
