import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  Calculator,
  CalendarDays,
  Car,
  Check,
  ClipboardList,
  FileSearch,
  Fuel,
  Gauge,
  Receipt,
  Repeat,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
  Wallet,
  Wrench,
} from 'lucide-react';
import SafeImage from './SafeImage';
import SnapCarousel from './SnapCarousel';
import Reveal from './Reveal';
import {
  BUY_CARS,
  BUY_FILTERS,
  CAR_CHECK_CARDS,
  LOAN_CARDS,
  SELL_BENEFITS,
  SELL_STEPS,
} from '../data/cyntCarsData';

const CHECK_ROUTES = {
  'free-car-check': '/car-check?tab=history',
  inspection: '/car-check?tab=pdi',
  valuation: '/used-car-valuation',
  challan: '/vehicle-challan',
};

const LOAN_TABS = {
  'used-car-loan': 'used',
  'balance-transfer': 'used',
  'loan-against-car': 'against',
  'new-car-loan': 'used',
};

/* -------------------------------------------------------------------------- */
/* Icon registries                                                             */
/* -------------------------------------------------------------------------- */
const SELL_ICONS = {
  clipboard: ClipboardList,
  tag: Tag,
  search: Search,
  wallet: Wallet,
};

const LOAN_ICONS = {
  car: Car,
  repeat: Repeat,
  banknote: Banknote,
  sparkles: Sparkles,
};

const CHECK_ICONS = {
  'file-search': FileSearch,
  wrench: Wrench,
  gauge: Gauge,
  receipt: Receipt,
};

const LOAN_SKINS = [
  {
    card: 'bg-brand-300 text-white',
    muted: 'text-white/70',
    iconWrap: 'bg-white/15 text-lime',
    chip: 'bg-white/12 text-white ring-1 ring-inset ring-white/20',
    divider: 'border-white/15',
    btn: 'bg-lime text-brand-900 hover:bg-white',
  },
  {
    card: 'bg-[#F3FCE4] text-brand-900 border border-lime-500/40',
    muted: 'text-slate-600',
    iconWrap: 'bg-lime text-brand-900',
    chip: 'bg-white/70 text-brand-900 ring-1 ring-inset ring-lime-600/30',
    divider: 'border-brand-900/10',
    btn: 'bg-brand-900 text-white hover:bg-brand-600',
  },
  {
    card: 'bg-brand-900 text-white',
    muted: 'text-white/65',
    iconWrap: 'bg-white/10 text-lime',
    chip: 'bg-white/10 text-white ring-1 ring-inset ring-white/15',
    divider: 'border-white/10',
    btn: 'bg-white text-brand-900 hover:bg-lime',
  },
  {
    card: 'bg-white text-brand-900 border border-brand-100 shadow-card',
    muted: 'text-slate-500',
    iconWrap: 'bg-brand-25 text-brand-400',
    chip: 'bg-brand-25 text-brand-400',
    divider: 'border-slate-100',
    btn: 'bg-brand-300 text-white hover:bg-brand-400',
  },
];

/* -------------------------------------------------------------------------- */
/* Buy car!!                                                                   */
/* -------------------------------------------------------------------------- */
function BuyCarSection({ onOpenEmi, onOpenCar }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All cars');

  const cars = useMemo(() => {
    if (filter === 'All cars') return BUY_CARS;
    if (filter === 'Automatic') return BUY_CARS.filter((c) => c.automatic);
    if (filter === 'Under ₹8 lakh') return BUY_CARS.filter((c) => c.price < 8);
    return BUY_CARS.filter((c) => c.category === filter);
  }, [filter]);

  const showAllCars = () => navigate('/buy-used-car');

  return (
    <section id="buy" className="relative scroll-mt-32 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Pre-owned marketplace</span>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              <h2 className="section-title">Buy car!!</h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-3 py-1.5 text-[11.5px] font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_-8px_rgba(239,68,68,0.9)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-white" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                Up to ₹2.5 lakh off
              </span>
            </div>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-slate-500">
              Hand-picked, refurbished and warranty-backed cars from 40+ brands. Every Cynt Assured car clears 200+
              quality checks and comes with a 12-month warranty.
            </p>
          </div>
          <button
            type="button"
            onClick={showAllCars}
            className="group inline-flex shrink-0 items-center gap-1.5 text-left text-[13.5px] font-semibold text-brand-400 transition hover:text-brand-300"
          >
            View all 21,000+ cars
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <SnapCarousel
            ariaLabel="buy cars"
            trackId="buy-cars-track"
            header={
              <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {BUY_FILTERS.map((f) => {
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      aria-pressed={active}
                      className={`relative shrink-0 rounded-full border px-4 py-2 text-[12.5px] font-semibold transition ${
                        active
                          ? 'border-brand-300 bg-brand-300 text-white shadow-pill'
                          : 'border-slate-200 bg-white text-brand-900/75 hover:border-brand-300 hover:text-brand-400'
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            }
            trackClassName="-mx-1 px-1"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {cars.map((car) => (
                <motion.article
                  key={car.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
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
                  className="snap-start-item group card-lift relative flex w-[282px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card sm:w-[310px]"
                >
                  {/* Image */}
                  <div className="relative">
                    <SafeImage
                      src={car.image}
                      alt={`${car.year} ${car.name}`}
                      className="h-[185px] w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-[1.06]"
                      fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/45 via-transparent to-transparent" />

                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-brand-400 shadow-sm backdrop-blur">
                      <BadgeCheck className="h-3.5 w-3.5 text-brand-300" />
                      {car.badge}
                    </span>

                    {car.isNew && (
                      <motion.span
                        initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.1 }}
                        className="absolute right-3 top-3 inline-flex items-center rounded-full bg-lime px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wide text-brand-900 shadow-[0_6px_16px_-4px_rgba(158,240,26,0.9)]"
                      >
                        New
                      </motion.span>
                    )}

                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-lime-600 shadow-sm backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-500" />
                      {car.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-brand-900/70 px-2.5 py-1 text-[10.5px] font-medium text-white backdrop-blur">
                      {car.city}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[15px] font-bold leading-snug text-brand-900">{car.name}</h3>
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
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenCar?.(car, 'used');
                        }}
                        aria-label={`View details for ${car.name}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-25 text-brand-400 transition duration-300 group-hover:bg-brand-300 group-hover:text-white"
                      >
                        <ArrowUpRight className="h-[18px] w-[18px]" />
                      </button>
                    </div>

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
                      className="mt-3 inline-flex items-center justify-between rounded-xl bg-brand-25/70 px-3 py-2 text-[11.5px] font-semibold text-brand-400 transition hover:bg-brand-300 hover:text-white"
                    >
                      <span>
                        EMI from <span className="font-bold">{car.emi}/mo</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px]">
                        <Calculator className="h-3.5 w-3.5" /> Calculate
                      </span>
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </SnapCarousel>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sell your car                                                               */
/* -------------------------------------------------------------------------- */
function SellCarSection() {
  const navigate = useNavigate();
  return (
    <section id="sell" className="relative scroll-mt-32 overflow-hidden bg-[#F7F7FF] py-16 sm:py-20">
      <div
        className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <span className="eyebrow">Sell with Cynt</span>
            <h2 className="section-title mt-3">
              Sell your car
              <br />
              in <span className="text-brand-300">24 hours</span>
            </h2>
            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-slate-500">
              Skip the endless calls and lowball offers. Get a fair, data-backed price for your car, a free doorstep
              inspection, and money in your bank account within 24 hours of saying yes.
            </p>

            <ul className="mt-6 space-y-3">
              {SELL_BENEFITS.map((benefit, i) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="flex items-start gap-2.5 text-[13.5px] font-medium text-brand-900"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-brand-900">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {benefit}
                </motion.li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={() => navigate('/sell-used-cars')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary !px-7 !py-3.5"
              >
                Get instant quote
                <ArrowRight className="h-4 w-4" />
              </motion.button>
              <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-500">
                <ShieldCheck className="h-4 w-4 text-lime-600" />
                Price locked for 3 days
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              <div>
                <p className="font-display text-[34px] font-bold leading-none text-brand-900">₹1,200 Cr+</p>
                <p className="mt-1 text-[12px] font-medium text-slate-500">paid out to car sellers</p>
              </div>
              <div className="hidden w-px bg-slate-200 sm:block" />
              <div>
                <p className="font-display text-[34px] font-bold leading-none text-brand-900">24 hrs</p>
                <p className="mt-1 text-[12px] font-medium text-slate-500">average time to payment</p>
              </div>
              <div className="hidden w-px bg-slate-200 sm:block" />
              <div>
                <p className="font-display text-[34px] font-bold leading-none text-brand-900">1.2 Lakh+</p>
                <p className="mt-1 text-[12px] font-medium text-slate-500">cars sold by happy owners</p>
              </div>
            </div>
          </Reveal>

          {/* Visual */}
          <Reveal delay={0.12} className="relative">
            <div className="relative mb-5 overflow-hidden rounded-[32px] bg-brand-900 shadow-[0_30px_60px_-24px_rgba(13,10,58,0.5)]">
              <SafeImage
                src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80"
                alt="Happy car owner handing over keys at a Cynt Cars hub"
                className="h-[240px] w-full sm:h-[280px]"
                imgClassName="object-cover"
                fallback="linear-gradient(135deg, #0D0A3A 0%, #2417B0 60%, #4736FE 100%)"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/55 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[11px] font-bold text-brand-900">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-900" />
                    Live quote · Mumbai
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
                    No haggling
                  </span>
                </div>
                <div className="max-w-[300px] text-white">
                  <p className="font-display text-[38px] font-bold leading-[0.95] sm:text-[44px]">
                    Your car’s best price, without the drama.
                  </p>
                  <p className="mt-2 text-[12.5px] text-white/75">
                    One free inspection. One fair offer. Money in 24 hours.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating quote card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 left-3 w-[250px] rounded-2xl border border-brand-100 bg-white p-4 shadow-card sm:left-auto sm:right-4 sm:w-[270px]"
            >
              <div className="flex items-center justify-between">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">Instant offer</p>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F3FCE4] px-2 py-0.5 text-[10px] font-bold text-lime-600">
                  <Check className="h-3 w-3" strokeWidth={3} /> Locked
                </span>
              </div>
              <p className="mt-2 text-[13px] font-semibold text-brand-900">Hyundai i20 Sportz · 2020</p>
              <div className="mt-2 flex items-end justify-between">
                <p className="font-display text-[30px] font-bold leading-none text-brand-900">₹6.42 L</p>
                <p className="text-[11px] font-medium text-slate-400">was ₹6.05 L</p>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand-25 px-3 py-2 text-[11px] font-semibold text-brand-400">
                <Wallet className="h-3.5 w-3.5" /> Paid within 24 hours of pickup
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* 4-step process */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SELL_STEPS.map((step, i) => {
            const Icon = SELL_ICONS[step.icon] ?? ClipboardList;
            return (
              <Reveal key={step.id} delay={i * 0.08} className="h-full">
                <button
                  type="button"
                  onClick={() => navigate('/sell-used-cars')}
                  aria-label={`Start selling — step ${step.step}: ${step.title}`}
                  className="card-lift group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-brand-100/70 bg-white p-5 text-left"
                >
                  <span className="pointer-events-none absolute -right-1 -top-4 font-display text-[92px] font-bold leading-none text-brand-25 transition-colors duration-300 group-hover:text-brand-100">
                    {step.step}
                  </span>
                  <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-25 text-brand-400 transition-colors duration-300 group-hover:bg-brand-300 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-4 text-[16px] font-bold leading-snug text-brand-900">{step.title}</h3>
                  <p className="relative mt-2 text-[12.5px] leading-relaxed text-slate-500">{step.text}</p>
                  <span className="relative mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-brand-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Start now <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Get loans                                                                   */
/* -------------------------------------------------------------------------- */
function LoansSection() {
  const navigate = useNavigate();
  return (
    <section id="loans" className="scroll-mt-32 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Cynt Capital</span>
            <h2 className="section-title mt-3">Get loans</h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-slate-500">
              Transparent rates, zero hidden charges and paperless approval in 60 seconds. Whatever your car dream
              looks like, there’s a Cynt loan built for it.
            </p>
          </div>
          <motion.button
            type="button"
            onClick={() => navigate('/loans#emi')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-ghost shrink-0 !px-5"
          >
            <Calculator className="h-4 w-4" />
            EMI calculator
          </motion.button>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {LOAN_CARDS.map((loan, i) => {
            const Icon = LOAN_ICONS[loan.icon] ?? Banknote;
            const skin = LOAN_SKINS[i % LOAN_SKINS.length];
            const isFirst = i === 0;
            const loanTab = LOAN_TABS[loan.id] ?? 'used';
            const openLoan = () => navigate(`/loans?tab=${loanTab}`);
            return (
              <Reveal key={loan.id} delay={i * 0.08} className="h-full">
                <motion.div
                  role="button"
                  tabIndex={0}
                  aria-label={`${loan.title} — check EMI`}
                  onClick={openLoan}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openLoan();
                    }
                  }}
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl p-5 ${skin.card}`}
                >
                  {isFirst && (
                    <span
                      className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-lime/25 blur-2xl"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative flex items-start justify-between gap-2">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${skin.iconWrap}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${skin.chip}`}>
                      {loan.tenure}
                    </span>
                  </div>

                  <h3 className="relative mt-4 font-display text-[27px] font-bold leading-none">{loan.title}</h3>
                  <p className={`relative mt-2 text-[12.5px] leading-relaxed ${skin.muted}`}>{loan.tagline}</p>

                  <div className={`relative mt-5 border-t border-dashed pt-4 ${skin.divider}`}>
                    <p className="flex items-baseline gap-1.5">
                      <span className="font-display text-[38px] font-bold leading-none">{loan.rate}</span>
                      <span className={`text-[11.5px] font-medium ${skin.muted}`}>{loan.rateLabel}</span>
                    </p>
                    <p className={`mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-semibold ${skin.muted}`}>
                      <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />
                      {loan.highlight}
                    </p>
                  </div>

                  <div className="relative mt-auto flex items-center justify-between gap-2 pt-5">
                    <p className="text-[12px] leading-tight">
                      <span className={`block ${skin.muted}`}>{loan.emiLabel ?? 'EMI from'}</span>
                      <span className="text-[15px] font-bold">{loan.emi}</span>
                      {!loan.emiLabel && <span className={`text-[11px] font-medium ${skin.muted}`}>/mo</span>}
                    </p>
                    <motion.button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/loans?tab=${loanTab}#emi`);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12px] font-bold transition ${skin.btn}`}
                    >
                      Check EMI
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Car check services                                                          */
/* -------------------------------------------------------------------------- */
function CarCheckSection() {
  const navigate = useNavigate();
  const activate = (actionId) => navigate(CHECK_ROUTES[actionId] ?? '/car-check');

  return (
    <section id="car-check" className="scroll-mt-32 bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-[36px] bg-brand-25 px-5 py-12 sm:px-10 sm:py-14">
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-lime/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-brand-200/60 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-400">
                Car check services
              </span>
              <h2 className="section-title mt-3 max-w-[560px]">
                Know your car <span className="text-brand-300">inside out</span>
              </h2>
            </div>
            <p className="max-w-[330px] text-[13.5px] leading-relaxed text-slate-600">
              Buying used? Selling yours? Our reports and engineers give you the full story before money changes hands.
            </p>
          </div>

          <div className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAR_CHECK_CARDS.map((card, i) => {
              const Icon = CHECK_ICONS[card.icon] ?? FileSearch;
              return (
                <Reveal key={card.id} delay={i * 0.08} className="h-full">
                  <motion.div
                    role="button"
                    tabIndex={0}
                    aria-label={`${card.title} — ${card.cta}`}
                    onClick={() => activate(card.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        activate(card.id);
                      }
                    }}
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className={`group flex h-full cursor-pointer flex-col rounded-3xl p-5 shadow-[0_10px_30px_-18px_rgba(13,10,58,0.25)] ${card.tone}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-400 shadow-sm transition-colors duration-300 group-hover:bg-brand-300 group-hover:text-white">
                        <Icon className="h-[22px] w-[22px]" />
                      </span>
                      <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-brand-400">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[26px] font-bold leading-none text-brand-900">{card.title}</h3>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-slate-600">{card.text}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-brand-900/10 pt-3.5">
                      <span className="text-[11.5px] font-semibold text-slate-500">{card.meta}</span>
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-brand-400">
                        {card.cta}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Combined export                                                             */
/* -------------------------------------------------------------------------- */
export default function BuySellLoanSections({ onOpenEmi, onOpenCar, onOpenAction }) {
  return (
    <>
      <BuyCarSection onOpenEmi={onOpenEmi} onOpenCar={onOpenCar} />
      <SellCarSection />
      <LoansSection />
      <CarCheckSection />
    </>
  );
}
