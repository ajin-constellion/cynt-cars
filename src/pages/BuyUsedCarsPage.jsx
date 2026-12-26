import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Calculator,
  CalendarDays,
  Car,
  Check,
  CheckCircle2,
  Fuel,
  Gauge,
  GitCompare,
  Heart,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import Reveal from '../components/Reveal';
import Modal from '../components/Modal';
import { useApp } from '../context/AppContext';
import {
  BUDGETS,
  SORT_OPTIONS,
  USED_BODY_TYPES,
  USED_BRANDS,
  USED_CARS,
  USED_FUELS,
  USED_TRANSMISSIONS,
} from '../data/siteData';

const SELECT_CLASS =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] font-medium text-brand-900 outline-none transition focus:border-brand-300 focus:ring-2 focus:ring-brand-100';
const LABEL_CLASS = 'mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400';

const CITIES_IN_STOCK = [...new Set(USED_CARS.map((car) => car.city))].sort();

function budgetLabel(key) {
  const preset = BUDGETS.find((b) => b.key === key);
  if (preset) return preset.label;
  const [min, max] = String(key).split('-').map(Number);
  if (Number.isFinite(min) && Number.isFinite(max)) return `₹${min} – ${max} lakh`;
  return key;
}

function ownerFor(car) {
  if (car.owner) return car.owner;
  if (car.year >= 2022) return '1st owner';
  if (car.year >= 2019) return '2nd owner';
  return '3rd owner';
}

function efficiencyFor(car) {
  if (car.fuel === 'Electric') return '350+ km range';
  if (car.fuel === 'CNG') return '26.5 km/kg';
  if (car.fuel === 'Diesel') return '19.2 kmpl';
  return '18.6 kmpl';
}

function specsFor(car) {
  if (Array.isArray(car.specs) && car.specs.length) return car.specs.join(' · ');
  return `${efficiencyFor(car)} · ${car.body}${car.fuel === 'Electric' ? ' EV' : ''}`;
}

export default function BuyUsedCarsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    onOpenCar,
    onOpenEmi,
    notify,
    shortlist,
    toggleShortlist,
    city: globalCity,
    setCity: setGlobalCity,
  } = useApp();
  const [showShortlist, setShowShortlist] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const cityParam = searchParams.get('city');
  const budget = searchParams.get('budget') || '';
  const brand = searchParams.get('brand') || '';
  const body = searchParams.get('body') || '';
  const fuel = searchParams.get('fuel') || '';
  const transmission = searchParams.get('transmission') || '';
  const sort = searchParams.get('sort') || 'recommended';
  const q = searchParams.get('q') || '';
  const assured = searchParams.get('assured') === '1';
  const hasExplicitFilter = Boolean(budget || brand || body || fuel || transmission || q || assured);
  const city = cityParam === 'all' ? '' : cityParam || (hasExplicitFilter ? '' : globalCity || '');

  // Keep the global Header city in sync with ?city= deep links
  useEffect(() => {
    if (cityParam && cityParam !== 'all' && cityParam !== globalCity) {
      setGlobalCity?.(cityParam, { silent: true });
    }
  }, [cityParam, globalCity, setGlobalCity]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
    setShowShortlist(false);
    setCompareIds([]);
  };

  const selectCityFilter = (value) => {
    if (!value) {
      updateParam('city', 'all');
      return;
    }
    updateParam('city', value);
    setGlobalCity?.(value, { silent: true });
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        notify?.('You can compare up to 3 cars at a time. Remove one to add another.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const compareCars = useMemo(
    () => compareIds.map((id) => USED_CARS.find((car) => car.id === id)).filter(Boolean),
    [compareIds],
  );

  const budgetIsCustom = budget && !BUDGETS.some((b) => b.key === budget);

  const activeChips = [
    cityParam && cityParam !== 'all' && { key: 'city', label: `City: ${city}` },
    !cityParam && city && { key: 'city', label: `Near you: ${city}` },
    cityParam === 'all' && { key: 'city', label: 'City: All cities' },
    budget && { key: 'budget', label: `Budget: ${budgetLabel(budget)}` },
    brand && { key: 'brand', label: `Brand: ${brand}` },
    body && { key: 'body', label: `Body: ${body === 'Luxury' ? 'Luxury & EVs' : body}` },
    fuel && { key: 'fuel', label: `Fuel: ${fuel}` },
    transmission && { key: 'transmission', label: `Transmission: ${transmission}` },
    q && { key: 'q', label: `Search: “${q}”` },
    assured && { key: 'assured', label: 'Mynt Assured only' },
  ].filter(Boolean);

  const filteredCars = useMemo(() => {
    const list = USED_CARS.filter((car) => {
      if (city && car.city !== city) return false;
      if (brand && car.brand !== brand) return false;
      if (body) {
        if (body === 'Luxury') {
          if (!(car.body === 'Luxury' || car.fuel === 'Electric')) return false;
        } else if (car.body !== body) {
          return false;
        }
      }
      if (fuel && car.fuel !== fuel) return false;
      if (transmission && car.transmission !== transmission) return false;
      if (budget) {
        const [min, max] = String(budget).split('-').map(Number);
        if (Number.isFinite(min) && car.price < min) return false;
        if (Number.isFinite(max) && car.price > max) return false;
      }
      if (assured && car.badge !== 'Mynt Assured') return false;
      if (q) {
        const haystack = `${car.name} ${car.brand} ${car.fuel} ${car.body} ${car.city}`.toLowerCase();
        if (!haystack.includes(q.trim().toLowerCase())) return false;
      }
      if (showShortlist && !shortlist.includes(car.id)) return false;
      return true;
    });

    const sorted = [...list];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'year-desc':
        sorted.sort((a, b) => b.year - a.year);
        break;
      case 'km-asc':
        sorted.sort((a, b) => parseInt(a.km.replace(/[^\d]/g, ''), 10) - parseInt(b.km.replace(/[^\d]/g, ''), 10));
        break;
      default:
        break;
    }
    return sorted;
  }, [city, brand, body, fuel, transmission, budget, assured, q, sort, showShortlist, shortlist]);

  return (
    <>
      <PageHero
        eyebrow="Pre-owned marketplace"
        title="Buy used cars"
        highlight="you can trust"
        description="Hand-picked, refurbished and warranty-backed cars from 40+ brands. Every Mynt Assured car clears 200+ quality checks and comes with a 12-month warranty and 5-day money-back promise."
        breadcrumb={[{ label: 'Buy used car' }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <Sparkles className="h-3.5 w-3.5" /> Every Mynt Assured car
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                ['200+', 'quality checks'],
                ['12 mo', 'warranty'],
                ['5 days', 'money-back'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/10 px-2 py-3">
                  <p className="font-display text-[28px] font-bold leading-none text-lime">{value}</p>
                  <p className="mt-1 text-[10.5px] font-medium text-white/75">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-white/70">
              Free RC transfer, transparent accident history and doorstep test drives in 38 cities.
            </p>
          </div>
        }
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white ring-1 ring-inset ring-white/20">
          <ShieldCheck className="h-4 w-4 text-lime" />
          Up to ₹2.5 lakh off this week
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12.5px] font-bold text-brand-900">
          {USED_CARS.length} hand-picked cars ready to drive
        </span>
      </PageHero>

      <section className="bg-[#F7F7FF] py-10 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          {/* Filters */}
          <Reveal>
            <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                    <SlidersHorizontal className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h2 className="font-display text-[26px] font-bold leading-none text-brand-900">Refine your search</h2>
                    <p className="mt-1 text-[12px] font-medium text-slate-500">
                      Filters update live — share the URL to send this shortlist to family.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowShortlist((v) => !v)}
                    aria-pressed={showShortlist}
                    className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[12.5px] font-semibold transition ${
                      showShortlist
                        ? 'border-red-200 bg-red-50 text-red-600'
                        : 'border-slate-200 bg-white text-brand-900 hover:border-brand-300 hover:text-brand-400'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${showShortlist ? 'fill-red-500 text-red-500' : ''}`} />
                    Shortlisted ({shortlist.length})
                  </button>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-[12.5px] font-semibold text-slate-500 transition hover:border-brand-300 hover:text-brand-400"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="filter-q" className={LABEL_CLASS}>
                    Search
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
                    <input
                      id="filter-q"
                      type="search"
                      value={q}
                      onChange={(e) => updateParam('q', e.target.value)}
                      placeholder="Swift, Creta, CNG…"
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-[13px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="filter-city" className={LABEL_CLASS}>
                    City
                  </label>
                  <select id="filter-city" value={city} onChange={(e) => selectCityFilter(e.target.value)} className={SELECT_CLASS}>
                    <option value="">All cities</option>
                    {CITIES_IN_STOCK.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-budget" className={LABEL_CLASS}>
                    Price range
                  </label>
                  <select id="filter-budget" value={budget} onChange={(e) => updateParam('budget', e.target.value)} className={SELECT_CLASS}>
                    {BUDGETS.map((b) => (
                      <option key={b.key || 'any'} value={b.key}>
                        {b.label}
                      </option>
                    ))}
                    {budgetIsCustom && <option value={budget}>{budgetLabel(budget)}</option>}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-brand" className={LABEL_CLASS}>
                    Brand
                  </label>
                  <select id="filter-brand" value={brand} onChange={(e) => updateParam('brand', e.target.value)} className={SELECT_CLASS}>
                    <option value="">All brands</option>
                    {USED_BRANDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-body" className={LABEL_CLASS}>
                    Body type
                  </label>
                  <select id="filter-body" value={body} onChange={(e) => updateParam('body', e.target.value)} className={SELECT_CLASS}>
                    <option value="">All body types</option>
                    {USED_BODY_TYPES.map((b) => (
                      <option key={b} value={b}>
                        {b === 'Luxury' ? 'Luxury & EVs' : b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-fuel" className={LABEL_CLASS}>
                    Fuel
                  </label>
                  <select id="filter-fuel" value={fuel} onChange={(e) => updateParam('fuel', e.target.value)} className={SELECT_CLASS}>
                    <option value="">Petrol, Diesel, CNG…</option>
                    {USED_FUELS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-transmission" className={LABEL_CLASS}>
                    Transmission
                  </label>
                  <select
                    id="filter-transmission"
                    value={transmission}
                    onChange={(e) => updateParam('transmission', e.target.value)}
                    className={SELECT_CLASS}
                  >
                    <option value="">Automatic & Manual</option>
                    {USED_TRANSMISSIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-sort" className={LABEL_CLASS}>
                    Sort by
                  </label>
                  <select id="filter-sort" value={sort} onChange={(e) => updateParam('sort', e.target.value)} className={SELECT_CLASS}>
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.key} value={option.key}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {activeChips.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-slate-200 pt-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Active</span>
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => {
                        if (chip.key === 'city' && !cityParam) updateParam('city', 'all');
                        else updateParam(chip.key, '');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-25 px-3 py-1.5 text-[12px] font-semibold text-brand-400 transition hover:bg-brand-300 hover:text-white"
                      aria-label={`Remove filter ${chip.label}`}
                    >
                      {chip.label}
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          {/* Results */}
          <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="section-title !text-[36px] sm:!text-[42px]">
                {showShortlist ? 'Your shortlist' : 'Cars matching your filters'}
              </h2>
              <p className="mt-2 text-[13px] font-medium text-slate-500">
                Showing <span className="font-bold text-brand-900">{filteredCars.length}</span> of {USED_CARS.length} cars
                {city ? ` in ${city}` : ' across India'} · every car inspected & warranty-backed
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] font-semibold text-brand-400 shadow-sm ring-1 ring-brand-100">
              <BadgeCheck className="h-4 w-4" />
              Mynt Assured
            </span>
          </div>

          {filteredCars.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-brand-200 bg-white px-6 py-14 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                <Car className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-[30px] font-bold text-brand-900">No cars match these filters yet</h3>
              <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-slate-500">
                {showShortlist && shortlist.length === 0
                  ? 'Tap the heart on any car to add it to your shortlist, then come back here to compare.'
                  : 'Try widening your budget or clearing a filter or two — new cars are added to the Mynt catalog every day.'}
              </p>
              <button type="button" onClick={clearFilters} className="btn-primary mt-5 !px-6">
                <RotateCcw className="h-4 w-4" />
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCars.map((car, index) => {
                const isShortlisted = shortlist.includes(car.id);
                return (
                  <Reveal key={car.id} delay={(index % 6) * 0.04} className="h-full">
                    <motion.article
                      layout
                      role="button"
                      tabIndex={0}
                      aria-label={`View details for ${car.year} ${car.name}`}
                      onClick={() => onOpenCar?.(car, 'used')}
                      onKeyDown={(e) => {
                        if (e.target !== e.currentTarget) return;
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onOpenCar?.(car, 'used');
                        }
                      }}
                      whileHover={{ y: -6 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                      className="card-lift group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card"
                    >
                      <div className="relative">
                        <SafeImage
                          src={car.image}
                          alt={`${car.year} ${car.name}`}
                          className="h-[196px] w-full"
                          imgClassName="transition-transform duration-700 group-hover:scale-[1.06]"
                          fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/45 via-transparent to-transparent" />

                        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-brand-400 shadow-sm backdrop-blur">
                          <BadgeCheck className="h-3.5 w-3.5 text-brand-300" />
                          {car.badge}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleShortlist(car.id);
                          }}
                          aria-label={isShortlisted ? `Remove ${car.name} from shortlist` : `Add ${car.name} to shortlist`}
                          aria-pressed={isShortlisted}
                          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur transition ${
                            isShortlisted
                              ? 'bg-red-500 text-white'
                              : 'bg-white/95 text-slate-500 hover:bg-white hover:text-red-500'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${isShortlisted ? 'fill-white' : ''}`} />
                        </button>

                        {car.isNew && (
                          <span className="absolute right-14 top-3 inline-flex items-center rounded-full bg-lime px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wide text-brand-900 shadow-sm">
                            New
                          </span>
                        )}

                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-lime-600 shadow-sm backdrop-blur">
                          <span className="h-1.5 w-1.5 rounded-full bg-lime-500" />
                          {car.tag}
                        </span>
                        <span className="absolute bottom-3 right-3 rounded-full bg-brand-900/70 px-2.5 py-1 text-[10.5px] font-medium text-white backdrop-blur">
                          {car.city}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-[15.5px] font-bold leading-snug text-brand-900">{car.name}</h3>
                            <p className="mt-0.5 text-[11.5px] font-medium text-slate-500">
                              {car.brand} · {car.body === 'Luxury' ? 'Luxury' : car.body}
                              {car.fuel === 'Electric' ? ' · EV' : ''}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-lg bg-brand-25 px-2 py-1 text-[11px] font-bold text-brand-400">
                            {car.year}
                          </span>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] font-medium text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Gauge className="h-3.5 w-3.5 text-brand-300" />
                            {car.km}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Fuel className="h-3.5 w-3.5 text-brand-300" />
                            {car.fuel}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <CalendarDays className="h-3.5 w-3.5 text-brand-300" />
                            {car.transmission}
                          </span>
                        </div>

                        <div className="mt-4 flex items-end justify-between gap-2 border-t border-dashed border-slate-200 pt-3.5">
                          <div>
                            <p className="flex items-baseline gap-2">
                              <span className="font-display text-[30px] font-bold leading-none text-brand-900">
                                ₹{car.price.toFixed(2)} L
                              </span>
                              <span className="text-[12px] font-medium text-slate-400 line-through">
                                ₹{car.oldPrice.toFixed(2)} L
                              </span>
                            </p>
                            <p className="mt-1 text-[11.5px] font-semibold text-lime-600">{car.savings}</p>
                          </div>
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-25 text-brand-400 transition duration-300 group-hover:bg-brand-300 group-hover:text-white">
                            <ArrowUpRight className="h-[18px] w-[18px]" />
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenEmi?.({
                                amount: Math.round(car.price * 100000),
                                rate: 10.99,
                                years: 5,
                                loanTitle: 'Used car loan',
                              });
                            }}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-25/70 px-3 py-2.5 text-[11.5px] font-semibold text-brand-400 transition hover:bg-brand-300 hover:text-white"
                          >
                            <Calculator className="h-3.5 w-3.5" />
                            EMI {car.emi}/mo
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenCar?.(car, 'used');
                            }}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-300 px-3 py-2.5 text-[11.5px] font-bold text-white transition hover:bg-brand-400"
                          >
                            View &amp; book
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <label
                          onClick={(e) => e.stopPropagation()}
                          className={`mt-2.5 flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[11.5px] font-semibold transition ${
                            compareIds.includes(car.id)
                              ? 'border-brand-300 bg-brand-25 text-brand-400'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-400'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <span
                              className={`inline-flex h-4 w-4 items-center justify-center rounded border-2 ${
                                compareIds.includes(car.id)
                                  ? 'border-brand-300 bg-brand-300 text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                              aria-hidden="true"
                            >
                              {compareIds.includes(car.id) && <Check className="h-3 w-3" strokeWidth={3.5} />}
                            </span>
                            {compareIds.includes(car.id) ? 'Selected for compare' : 'Add to compare'}
                          </span>
                          <input
                            type="checkbox"
                            checked={compareIds.includes(car.id)}
                            onChange={() => toggleCompare(car.id)}
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Compare ${car.year} ${car.name}`}
                            className="sr-only"
                          />
                          <GitCompare className="h-3.5 w-3.5" />
                        </label>
                      </div>
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          )}

          {/* Assurance strip */}
          <div className="mt-12 grid gap-4 rounded-3xl bg-brand-900 p-6 text-white sm:grid-cols-3 sm:p-8" id="assurance">
            {[
              [ShieldCheck, '200+ quality checks', 'Engine, frame, paint, electricals and paperwork verified before listing.'],
              [CheckCircle2, '12-month warranty', 'Free repairs on covered components at any Mynt hub or partner garage.'],
              [Sparkles, '5-day money-back', 'Not in love with it? Return the car within 5 days and 300 km for a full refund.'],
            ].map(([Icon, title, text]) => (
              <div key={title} className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-lime text-brand-900">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-white">{title}</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-white/65">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating compare bar */}
      {compareCars.length > 0 && (
        <div className="fixed bottom-4 left-1/2 z-[70] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border border-brand-100 bg-white p-3 shadow-mega">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
              <GitCompare className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-bold text-brand-900">Compare cars ({compareCars.length}/3)</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {compareCars.map((car) => (
                  <span
                    key={car.id}
                    className="inline-flex items-center gap-1 rounded-full bg-brand-25 px-2.5 py-0.5 text-[10.5px] font-semibold text-brand-400"
                  >
                    {car.name}
                    <button
                      type="button"
                      onClick={() => toggleCompare(car.id)}
                      aria-label={`Remove ${car.name} from compare`}
                      className="rounded-full p-0.5 transition hover:bg-white hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="inline-flex h-9 items-center rounded-full border border-slate-200 bg-white px-3.5 text-[12px] font-semibold text-slate-500 transition hover:border-brand-300 hover:text-brand-400"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                disabled={compareCars.length < 2}
                className="btn-primary !px-4 !py-2.5 !text-[12px] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Compare now
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          {compareCars.length < 2 && (
            <p className="mt-2 text-[11px] font-medium text-slate-400">
              Select at least 2 cars to compare them side by side.
            </p>
          )}
        </div>
      )}

      {/* Compare Cars modal */}
      <Modal
        open={compareOpen && compareCars.length >= 2}
        onClose={() => setCompareOpen(false)}
        title="Compare cars side by side"
        subtitle="Pricing, ownership and key specs at a glance — up to 3 Mynt Assured cars."
        maxWidth="max-w-5xl"
        labelledBy="compare-modal-title"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[12.5px]">
            <thead>
              <tr>
                <th className="w-[150px] p-3 align-bottom text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Specification
                </th>
                {compareCars.map((car) => (
                  <th key={car.id} className="p-3 align-top">
                    <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white">
                      <SafeImage
                        src={car.image}
                        alt={car.name}
                        className="h-28 w-full"
                        fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                      />
                      <div className="p-3">
                        <p className="text-[13px] font-bold leading-snug text-brand-900">{car.name}</p>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                          {car.year} · {car.badge}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            toggleCompare(car.id);
                            if (compareCars.length <= 2) setCompareOpen(false);
                          }}
                          className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-red-500 transition hover:text-red-600"
                        >
                          <X className="h-3 w-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100/70">
              {[
                [
                  'Price',
                  (car) => (
                    <span className="font-display text-[21px] font-bold leading-none text-brand-900">
                      ₹{car.price.toFixed(2)} L
                    </span>
                  ),
                ],
                ['Year', (car) => car.year],
                ['Kilometres (KM)', (car) => car.km],
                ['Fuel', (car) => car.fuel],
                ['Transmission', (car) => car.transmission],
                ['Owner', (car) => ownerFor(car)],
                ['Mileage / specs', (car) => specsFor(car)],
                ['Body type', (car) => car.body],
                ['Location', (car) => car.city],
                ['EMI from', (car) => `${car.emi}/mo`],
                ['Savings', (car) => <span className="text-lime-600">{car.savings}</span>],
              ].map(([label, render]) => (
                <tr key={label}>
                  <th className="p-3 text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-400">{label}</th>
                  {compareCars.map((car) => (
                    <td key={car.id} className="p-3 font-semibold text-brand-900">
                      {render(car)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              setCompareOpen(false);
              setCompareIds([]);
            }}
            className="btn-ghost !px-5 !py-2.5"
          >
            <RotateCcw className="h-4 w-4" /> Clear comparison
          </button>
          <button type="button" onClick={() => setCompareOpen(false)} className="btn-primary !px-6 !py-2.5">
            Close
          </button>
        </div>
      </Modal>
    </>
  );
}
