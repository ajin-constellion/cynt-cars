import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Car,
  Home,
  Receipt,
  ShieldCheck,
  Tag,
  Umbrella,
  Wallet,
} from 'lucide-react';
import SafeImage from './SafeImage';

const HERO_PHOTO =
  'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80';

const DOCK_TABS = [
  {
    id: 'home',
    label: 'Home',
    to: '/',
    icon: Home,
    match: (p) => p === '/',
    badge: 'bg-brand-300 text-white',
  },
  {
    id: 'buy',
    label: 'Buy used car',
    to: '/buy-used-car',
    icon: Car,
    match: (p) => p.startsWith('/buy-used-car'),
    badge: 'bg-orange-100 text-orange-500',
  },
  {
    id: 'sell',
    label: 'Sell car',
    to: '/sell-used-cars',
    icon: Tag,
    match: (p) => ['/sell-used-cars', '/used-car-valuation', '/scrap-cars'].some((x) => p.startsWith(x)),
    badge: 'bg-emerald-100 text-emerald-600',
  },
  {
    id: 'loans',
    label: 'Loans',
    to: '/loans',
    icon: Wallet,
    match: (p) => p.startsWith('/loans'),
    badge: 'bg-violet-100 text-violet-600',
  },
  {
    id: 'challan',
    label: 'Challan',
    to: '/vehicle-challan',
    icon: Receipt,
    match: (p) => p.startsWith('/vehicle-challan'),
    badge: 'bg-rose-100 text-rose-500',
  },
  {
    id: 'check',
    label: 'Car check',
    to: '/car-check',
    icon: ShieldCheck,
    match: (p) => p.startsWith('/car-check'),
    badge: 'bg-cyan-100 text-cyan-600',
  },
  {
    id: 'insurance',
    label: 'Insurance',
    to: '/vehicle-insurance',
    icon: Umbrella,
    match: (p) => p.startsWith('/vehicle-insurance'),
    badge: 'bg-amber-100 text-amber-600',
  },
];

export default function HeroSection() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <section className="relative bg-[#4736FE] text-white">
      <div className="relative mx-auto h-[480px] max-w-[1440px] lg:h-[500px]">
        {/* Right-side lifestyle photo with a large convex blue curve */}
        <div className="absolute inset-y-0 right-0 w-[58%] overflow-hidden sm:w-[56%]">
          <SafeImage
            src={HERO_PHOTO}
            alt="Driver enjoying a smooth drive in a modern car cabin"
            eager
            className="h-full w-full"
            imgClassName="object-cover object-center"
            fallback="linear-gradient(135deg, #2417B0 0%, #4736FE 55%, #0D0A3A 100%)"
          />
          {/* Blue convex curve sweeping into the photo */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-[34%] text-[#4736FE]"
            aria-hidden="true"
          >
            <path d="M0 0 H34 C 88 26, 88 74, 34 100 H0 Z" fill="currentColor" />
          </svg>
          {/* Soft blue wash fading into the photo so the curve has no harsh seam */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-brand-300 via-brand-300/80 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Left copy */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1320px] items-center px-4 pb-16 sm:px-6 lg:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[64%] sm:max-w-[560px]"
          >
            <h1 className="font-sans text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              Buy and sell cars
            </h1>
            <motion.button
              type="button"
              onClick={() => navigate('/buy-used-car')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-[14.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white sm:mt-8"
            >
              Explore cars
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom floating tab dock */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex translate-y-1/2 justify-center px-3 sm:px-6">
          <nav
            aria-label="Quick shortcuts"
            className="w-full max-w-[900px] rounded-t-2xl bg-white px-1 py-2 shadow-lg sm:px-3 sm:py-2.5"
          >
            <div className="flex items-stretch justify-between gap-0.5">
              {DOCK_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = tab.match(location.pathname);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigate(tab.to)}
                    aria-current={active ? 'page' : undefined}
                    className="group relative flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-0.5 pb-2 pt-1 text-center transition-colors"
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9 ${tab.badge}`}
                    >
                      <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                    </span>
                    <span
                      className={`w-full truncate text-[8.5px] font-semibold leading-tight sm:text-[11px] ${
                        active ? 'text-brand-300' : 'text-slate-700'
                      }`}
                    >
                      {tab.label}
                    </span>
                    {active && (
                      <span className="absolute bottom-0 left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-full bg-brand-300 sm:w-9" />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
