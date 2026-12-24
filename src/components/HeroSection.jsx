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
    badge: 'from-[#8175FF] to-[#3222D9] shadow-[0_6px_14px_-4px_rgba(71,54,254,0.75)]',
  },
  {
    id: 'buy',
    label: 'Buy used car',
    to: '/buy-used-car',
    icon: Car,
    match: (p) => p.startsWith('/buy-used-car'),
    badge: 'from-[#FFC078] to-[#F97316] shadow-[0_6px_14px_-4px_rgba(249,115,22,0.6)]',
  },
  {
    id: 'sell',
    label: 'Sell car',
    to: '/sell-used-cars',
    icon: Tag,
    match: (p) => ['/sell-used-cars', '/used-car-valuation', '/scrap-cars'].some((x) => p.startsWith(x)),
    badge: 'from-[#6EE7B7] to-[#059669] shadow-[0_6px_14px_-4px_rgba(5,150,105,0.55)]',
  },
  {
    id: 'loans',
    label: 'Loans',
    to: '/loans',
    icon: Wallet,
    match: (p) => p.startsWith('/loans'),
    badge: 'from-[#C4B5FD] to-[#7C3AED] shadow-[0_6px_14px_-4px_rgba(124,58,237,0.55)]',
  },
  {
    id: 'challan',
    label: 'Challan',
    to: '/vehicle-challan',
    icon: Receipt,
    match: (p) => p.startsWith('/vehicle-challan'),
    badge: 'from-[#FDA4AF] to-[#E11D48] shadow-[0_6px_14px_-4px_rgba(225,29,72,0.55)]',
  },
  {
    id: 'check',
    label: 'Car check',
    to: '/car-check',
    icon: ShieldCheck,
    match: (p) => p.startsWith('/car-check'),
    badge: 'from-[#67E8F9] to-[#0891B2] shadow-[0_6px_14px_-4px_rgba(8,145,178,0.55)]',
  },
  {
    id: 'insurance',
    label: 'Insurance',
    to: '/vehicle-insurance',
    icon: Umbrella,
    match: (p) => p.startsWith('/vehicle-insurance'),
    badge: 'from-[#FDE68A] to-[#D97706] shadow-[0_6px_14px_-4px_rgba(217,119,6,0.55)]',
  },
];

export default function HeroSection() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <section className="relative bg-[#4736FE] text-white">
      <div className="relative mx-auto h-[440px] max-w-[1440px] lg:h-[480px]">
        {/* Right-side lifestyle photo with a smooth convex blue curve */}
        <div className="absolute inset-y-0 right-0 w-[60%] overflow-hidden sm:w-[56%]">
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
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-[36%] text-[#4736FE]"
            aria-hidden="true"
          >
            <path d="M0 0 H34 C 88 24, 88 76, 34 100 H0 Z" fill="currentColor" />
          </svg>
          {/* Soft blue wash fading into the photo so the curve has no harsh seam */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[54%] bg-gradient-to-r from-[#4736FE] via-[#4736FE]/75 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Left copy */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1180px] items-center px-4 pb-16 sm:px-6 lg:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[68%] sm:max-w-[560px]"
          >
            <h1 className="font-sans text-5xl font-semibold leading-[1.05] tracking-[-0.03em] text-white lg:text-6xl">
              Buy and sell cars
            </h1>
            <motion.button
              type="button"
              onClick={() => navigate('/buy-used-car')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-[14.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white sm:mt-7"
            >
              Explore cars
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom floating tab dock */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex translate-y-1/2 justify-center px-3 sm:px-6">
          <nav
            aria-label="Quick shortcuts"
            className="w-full max-w-[860px] rounded-2xl border border-slate-100 bg-white px-1.5 py-2 shadow-[0_16px_40px_-12px_rgba(13,10,58,0.35)] sm:px-3 sm:py-2.5"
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
                      className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ring-1 ring-white/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105 sm:h-10 sm:w-10 ${tab.badge}`}
                    >
                      <span
                        className="pointer-events-none absolute inset-x-1.5 top-1 h-1/3 rounded-full bg-white/30 blur-[2px]"
                        aria-hidden="true"
                      />
                      <Icon className="relative h-4 w-4 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.22)] sm:h-[18px] sm:w-[18px]" />
                    </span>
                    <span
                      className={`w-full truncate text-[8px] font-semibold leading-tight sm:text-[11px] ${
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
