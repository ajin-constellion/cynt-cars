import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronUp,
  FileText,
  Receipt,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import SafeImage from './SafeImage';
import Reveal from './Reveal';
import { MANAGE_VEHICLES, MORE_NEW_CARS, TRENDING_NEW_CARS } from '../data/cyntCarsData';

const MANAGE_ICONS = {
  receipt: Receipt,
  shield: ShieldCheck,
  wrench: Wrench,
  file: FileText,
  tag: Tag,
  trending: TrendingUp,
};

/* -------------------------------------------------------------------------- */
/* Manage your vehicle — full-bleed #4736FE, 6-column white card grid          */
/* -------------------------------------------------------------------------- */
const MANAGE_ROUTES = {
  challan: { to: '/vehicle-challan' },
  insurance: { to: '/vehicle-insurance' },
  service: { action: 'manage-service' },
  rc: { to: '/rc-transfer' },
  fastag: { action: 'manage-fastag' },
  resale: { to: '/used-car-valuation' },
};

export function ManageVehicleSection({ onOpenAction }) {
  const navigate = useNavigate();
  const activate = (item) => {
    const route = MANAGE_ROUTES[item.id];
    if (route?.to) {
      navigate(route.to);
    } else if (route?.action) {
      onOpenAction?.(route.action);
    }
  };

  return (
    <section id="manage" className="relative scroll-mt-32 overflow-hidden bg-brand-300 py-16 text-white sm:py-20">
      {/* Decorative layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#6A5CFF] opacity-60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 right-[-40px] h-96 w-96 rounded-full bg-brand-500/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[12%] top-8 hidden h-24 w-24 rounded-full bg-lime/90 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[18%] top-24 hidden h-10 w-10 rounded-full border-[6px] border-lime/60 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime ring-1 ring-inset ring-white/15">
              <Sparkles className="h-3.5 w-3.5" />
              Cynt owner hub
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[0.95] text-white sm:text-5xl lg:text-[52px]">
              Manage your vehicle
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-white/75">
              Six essentials for every car owner — challans, insurance, service and more — in one calm, clutter-free
              dashboard.
            </p>
          </div>
          <motion.button
            type="button"
            onClick={() => onOpenAction?.('hub')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-bold text-brand-400 transition-colors hover:bg-lime hover:text-brand-900"
          >
            Open owner hub
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </Reveal>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {MANAGE_VEHICLES.map((item, i) => {
            const Icon = MANAGE_ICONS[item.icon] ?? Wrench;
            return (
              <Reveal key={item.id} delay={i * 0.06} className="h-full">
                <motion.div
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.title} — ${item.cta}`}
                  onClick={() => activate(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      activate(item);
                    }
                  }}
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="group flex h-full cursor-pointer flex-col rounded-3xl bg-white p-4 text-brand-900 shadow-[0_18px_40px_-20px_rgba(13,10,58,0.6)] sm:p-5"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-25 text-brand-400 transition-colors duration-300 group-hover:bg-brand-300 group-hover:text-lime">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold leading-snug text-brand-900">{item.title}</h3>
                  <p className="mt-2 flex-1 text-[12px] leading-relaxed text-slate-500">{item.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold text-brand-400">
                    {item.cta}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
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
/* Trending new cars — 6-col numbered 1–6 watermark grid                       */
/* -------------------------------------------------------------------------- */
export function TrendingNewCarsSection({ onOpenCar }) {
  const [showAll, setShowAll] = useState(false);
  const visibleCars = showAll ? [...TRENDING_NEW_CARS, ...MORE_NEW_CARS] : TRENDING_NEW_CARS;

  return (
    <section id="trending" className="scroll-mt-32 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Fresh arrivals · 2026</span>
            <h2 className="section-title mt-3">Trending new cars</h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-slate-500">
              The newest launches India can’t stop searching for — with on-road prices, EMI options and exchange
              bonuses waiting for you.
            </p>
          </div>
          <div className="flex w-fit shrink-0 flex-wrap items-center gap-2">
            <motion.button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-brand-900 px-5 py-3 text-[13px] font-bold text-white transition-colors hover:bg-brand-300"
            >
              {showAll ? 'Show less' : `View all ${TRENDING_NEW_CARS.length + MORE_NEW_CARS.length}`}
              {showAll ? (
                <ChevronUp className="h-4 w-4 transition-transform duration-300" />
              ) : (
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
            </motion.button>
            <Link
              to="/new-cars"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-3 text-[13px] font-bold text-brand-400 transition-colors hover:border-brand-300 hover:bg-brand-25"
            >
              New car showroom
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {visibleCars.map((car, i) => (
            <Reveal key={car.id} delay={(i % 6) * 0.06} className="h-full">
              <motion.article
                role="button"
                tabIndex={0}
                aria-label={`View offers for ${car.name}`}
                onClick={() => onOpenCar?.(car, 'new')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenCar?.(car, 'new');
                  }
                }}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-brand-100/70 bg-gradient-to-b from-brand-25/70 to-white p-3 transition-shadow duration-300 hover:shadow-card-hover"
              >
                {/* Watermark rank number */}
                <span
                  className="pointer-events-none absolute -top-3 right-1 z-10 select-none font-display text-[74px] font-bold leading-none text-brand-300/15 transition-colors duration-300 group-hover:text-brand-300/30"
                  aria-hidden="true"
                >
                  {car.rank}
                </span>

                <div className="relative">
                  <SafeImage
                    src={car.image}
                    alt={car.name}
                    className="h-[128px] w-full rounded-2xl"
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.07]"
                    fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                  />
                  <span className="absolute left-2 top-2 inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-brand-300 px-1.5 text-[11px] font-bold text-white shadow-pill">
                    #{car.rank}
                  </span>
                  <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-brand-400 shadow-sm backdrop-blur">
                    {car.badge}
                  </span>
                </div>

                <div className="relative mt-3 flex flex-1 flex-col px-1 pb-1">
                  <h3 className="text-[13.5px] font-bold leading-snug text-brand-900">{car.name}</h3>
                  <p className="mt-1 text-[10.5px] font-medium leading-snug text-slate-500">{car.meta}</p>
                  <p className="mt-3 font-display text-[26px] font-bold leading-none text-brand-400">
                    {car.price}
                    <span className="ml-1 text-[11px] font-medium text-slate-400">onwards</span>
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 border-t border-dashed border-brand-100 pt-2.5 text-[11.5px] font-bold text-brand-900 transition group-hover:text-brand-400">
                    View offers
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ManageAndTrending({ onOpenAction, onOpenCar }) {
  return (
    <>
      <ManageVehicleSection onOpenAction={onOpenAction} />
      <TrendingNewCarsSection onOpenCar={onOpenCar} />
    </>
  );
}
