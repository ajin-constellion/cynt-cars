import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import Reveal from './Reveal';
import StudioPhoto from './StudioPhoto';
import { StudioCar } from './StudioArt';
import { TRENDING_NEW_CARS } from '../data/cyntCarsData';

const SECTION_HEADING = 'font-sans text-[22px] font-bold tracking-tight text-slate-900 sm:text-[26px]';

const MANAGE_CARDS = [
  {
    id: 'challan',
    label: 'Pay challan',
    icon: Receipt,
    badge: 'bg-blue-100 text-blue-600',
    to: '/vehicle-challan',
  },
  {
    id: 'fastag',
    label: 'Recharge FASTag',
    icon: CreditCard,
    badge: 'bg-amber-100 text-amber-600',
    action: 'manage-fastag',
  },
  {
    id: 'insurance',
    label: 'Get car insurance',
    icon: ShieldCheck,
    badge: 'bg-emerald-100 text-emerald-600',
    to: '/vehicle-insurance',
  },
  {
    id: 'roadside',
    label: 'Roadside assistance',
    icon: Wrench,
    badge: 'bg-rose-100 text-rose-500',
    action: 'manage-service',
  },
  {
    id: 'warranty',
    label: 'Get warranty',
    icon: BadgeCheck,
    badge: 'bg-violet-100 text-violet-600',
    to: '/car-check?tab=pdi',
  },
  {
    id: 'buyback',
    label: 'Get assured buyback',
    icon: RefreshCw,
    badge: 'bg-cyan-100 text-cyan-600',
    to: '/used-car-valuation',
  },
];

const TRENDING_ART = {
  curvv: { body: 'coupe', palette: 'blue' },
  sierra: { body: 'suv', palette: 'white' },
  defender: { body: 'suv', palette: 'orange' },
  harrier: { body: 'suv', palette: 'dark' },
  'range-rover': { body: 'suv', palette: 'silver' },
  'xev-9s': { body: 'coupe', palette: 'teal' },
};

const FALLBACK_ART = [
  { body: 'sedan', palette: 'blue' },
  { body: 'hatch', palette: 'orange' },
  { body: 'suv', palette: 'teal' },
  { body: 'coupe', palette: 'violet' },
  { body: 'suv', palette: 'dark' },
  { body: 'sedan', palette: 'red' },
];

/* -------------------------------------------------------------------------- */
/* Manage your vehicle — full-bleed #4736FE, 6 white cards in one row          */
/* -------------------------------------------------------------------------- */
export function ManageVehicleSection({ onOpenAction }) {
  const navigate = useNavigate();

  const activate = (item) => {
    if (item.to) {
      navigate(item.to);
    } else if (item.action) {
      onOpenAction?.(item.action);
    }
  };

  return (
    <section id="manage" className="relative scroll-mt-32 overflow-hidden bg-brand-300 py-6 text-white sm:py-8">
      <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <h2 className="font-sans text-[22px] font-bold tracking-tight text-white sm:text-[26px]">
            Manage your vehicle
          </h2>
        </Reveal>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {MANAGE_CARDS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={i * 0.05} className="h-full">
                <motion.button
                  type="button"
                  onClick={() => activate(item)}
                  aria-label={item.label}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="relative flex aspect-[1.25/1] w-full flex-col rounded-2xl bg-white p-3.5 text-left sm:aspect-[3/2] sm:p-4"
                >
                  <span className="block max-w-[82%] text-[13px] font-bold leading-snug text-slate-900 sm:text-[14px]">
                    {item.label}
                  </span>
                  <span
                    className={`absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-xl sm:bottom-3.5 sm:right-3.5 sm:h-9 sm:w-9 ${item.badge}`}
                  >
                    <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                  </span>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Trending new cars — 6 tall portrait cards with giant watermark rank         */
/* -------------------------------------------------------------------------- */
export function TrendingNewCarsSection({ onOpenCar }) {
  return (
    <section id="trending" className="scroll-mt-32 bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal className="flex items-center justify-between gap-4">
          <h2 className={SECTION_HEADING}>Trending new cars</h2>
          <Link
            to="/new-cars"
            className="inline-flex shrink-0 items-center gap-1 text-[13.5px] font-semibold text-brand-300 transition hover:text-brand-400"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-4">
          {TRENDING_NEW_CARS.slice(0, 6).map((car, i) => {
            const art = TRENDING_ART[car.id] ?? FALLBACK_ART[i % FALLBACK_ART.length];
            return (
              <Reveal key={car.id} delay={(i % 6) * 0.05} className="h-full">
                <button
                  type="button"
                  onClick={() => onOpenCar?.(car, 'new')}
                  aria-label={`View offers for ${car.name}`}
                  className="studio-card group relative flex aspect-[5/6] w-full flex-col items-start justify-between overflow-hidden rounded-2xl text-left transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Giant faint watermark rank */}
                  <span
                    className="pointer-events-none absolute -top-2 right-1 z-0 select-none font-sans text-[88px] font-bold leading-none text-slate-900/[0.06] transition-colors duration-300 group-hover:text-slate-900/[0.09] sm:text-[96px]"
                    aria-hidden="true"
                  >
                    {car.rank}
                  </span>

                  <span className="relative z-20 block w-full p-4 pb-0 text-left">
                    <span className="block max-w-[82%] text-[14.5px] font-bold leading-tight text-slate-900 sm:text-[15.5px]">
                      {car.name}
                    </span>
                    <span className="mt-1 block text-[11px] font-semibold text-slate-500">{car.price}</span>
                  </span>

                  {car.image?.startsWith('/images/') ? (
                    <span
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[66%] transition-transform duration-500 group-hover:scale-105"
                      aria-hidden="true"
                    >
                      <StudioPhoto
                        src={car.image}
                        alt={`${car.name} studio photo`}
                        className="h-full w-full"
                        imgClassName="object-cover object-[50%_68%]"
                      />
                    </span>
                  ) : (
                    <span
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center transition-transform duration-500 group-hover:scale-105"
                      aria-hidden="true"
                    >
                      <span className="aspect-[2/1] w-[132%] max-w-none">
                        <StudioCar body={art.body} palette={art.palette} label={`${car.name} studio illustration`} className="h-full w-full" />
                      </span>
                    </span>
                  )}
                </button>
              </Reveal>
            );
          })}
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
