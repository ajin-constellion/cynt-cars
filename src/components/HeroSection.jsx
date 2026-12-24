import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SafeImage from './SafeImage';
import { HOME_STUDIO_IMAGES } from '../data/cyntCarsData';

const HERO_PHOTO = HOME_STUDIO_IMAGES.hero;

function DockIcon({ id }) {
  switch (id) {
    case 'home':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
          <defs>
            <linearGradient id="d-home" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D5FFD" />
              <stop offset="100%" stopColor="#3B2BE3" />
            </linearGradient>
          </defs>
          <path d="M5 19L20 7l15 12v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V19z" fill="url(#d-home)" />
          <path d="M3 19.5L20 5.5l17 14" stroke="#4736FE" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="15.5" y="21" width="9" height="14" rx="2" fill="#FFFFFF" />
        </svg>
      );
    case 'buy':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
          <defs>
            <linearGradient id="d-buy" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF8A4C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path d="M8 21l3.5-8.5A3 3 0 0 1 14.3 10.5h11.4a3 3 0 0 1 2.8 2L32 21H8z" fill="#FDBA74" />
          <rect x="5" y="19" width="30" height="11" rx="4" fill="url(#d-buy)" />
          <circle cx="11.5" cy="29.5" r="3.5" fill="#1E293B" />
          <circle cx="28.5" cy="29.5" r="3.5" fill="#1E293B" />
          <circle cx="11.5" cy="29.5" r="1.4" fill="#E2E8F0" />
          <circle cx="28.5" cy="29.5" r="1.4" fill="#E2E8F0" />
          <rect x="9" y="22" width="5" height="2.4" rx="1" fill="#FFF7ED" />
          <rect x="26" y="22" width="5" height="2.4" rx="1" fill="#FFF7ED" />
        </svg>
      );
    case 'sell':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
          <defs>
            <linearGradient id="d-sell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <path d="M7 10a3 3 0 0 1 3-3h10.5a3 3 0 0 1 2.1.9l11.5 11.5a3 3 0 0 1 0 4.2l-9.5 9.5a3 3 0 0 1-4.2 0L8.9 21.6A3 3 0 0 1 8 19.5V10z" fill="url(#d-sell)" />
          <circle cx="14.5" cy="14.5" r="2.6" fill="#FFFFFF" />
          <path d="M18 22h7m-5.5 3.5H25M20.5 18.5c2 0 3.2 1.2 3.2 2.8 0 1.8-1.4 2.8-3.4 2.8H18l5 5.4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'loans':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
          <defs>
            <linearGradient id="d-loan" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <rect x="6" y="11" width="28" height="21" rx="4.5" fill="url(#d-loan)" />
          <path d="M6 15.5h28" stroke="#DDD6FE" strokeWidth="2.5" />
          <rect x="23" y="19" width="12" height="7.5" rx="2.5" fill="#F5F3FF" />
          <circle cx="27" cy="22.8" r="1.8" fill="#6D28D9" />
        </svg>
      );
    case 'challan':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
          <defs>
            <linearGradient id="d-chal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <path d="M10 6h20a2 2 0 0 1 2 2v26l-4-2.5L24 34l-4-2.5L16 34l-4-2.5L8 34V8a2 2 0 0 1 2-2z" fill="url(#d-chal)" />
          <rect x="13" y="12" width="14" height="2.6" rx="1.3" fill="#FFFFFF" />
          <rect x="13" y="17.5" width="14" height="2.6" rx="1.3" fill="#FFE4E6" />
          <rect x="13" y="23" width="9" height="2.6" rx="1.3" fill="#FFE4E6" />
        </svg>
      );
    case 'check':
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
          <defs>
            <linearGradient id="d-chk" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <path d="M20 5l12 4.5v9.8c0 7.7-5.1 14-12 16.2-6.9-2.2-12-8.5-12-16.2V9.5L20 5z" fill="url(#d-chk)" />
          <path d="M14.5 20.5l3.8 3.8 7.5-7.8" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'insurance':
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true">
          <defs>
            <linearGradient id="d-ins" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path d="M7 20C7 12.5 12.8 7.5 20 7.5S33 12.5 33 20H7z" fill="url(#d-ins)" />
          <path d="M20 20v11a3 3 0 0 1-6 0" stroke="#92400E" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M20 5v2.5" stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
  }
}

const DOCK_TABS = [
  { id: 'home', label: 'Home', to: '/', match: (p) => p === '/' },
  { id: 'buy', label: 'Buy used car', to: '/buy-used-car', match: (p) => p.startsWith('/buy-used-car') },
  {
    id: 'sell',
    label: 'Sell car',
    to: '/sell-used-cars',
    match: (p) => ['/sell-used-cars', '/used-car-valuation', '/scrap-cars'].some((x) => p.startsWith(x)),
  },
  { id: 'loans', label: 'Loans', to: '/loans', match: (p) => p.startsWith('/loans') },
  { id: 'challan', label: 'Challan', to: '/vehicle-challan', match: (p) => p.startsWith('/vehicle-challan') },
  { id: 'check', label: 'Car check', to: '/car-check', match: (p) => p.startsWith('/car-check') },
  { id: 'insurance', label: 'Insurance', to: '/vehicle-insurance', match: (p) => p.startsWith('/vehicle-insurance') },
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
            alt="Two friends enjoying a drive in a modern car cabin"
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

        {/* Bottom docked tab bar — flush with the white page below + flared corner fillets */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex justify-center px-3 sm:px-6">
          <nav
            aria-label="Quick shortcuts"
            className="relative w-full max-w-[780px] rounded-t-2xl bg-white px-2 pt-3 pb-2 sm:px-5 sm:pt-3.5 sm:pb-2.5"
          >
            {/* Left & right concave outward-flared corner fillets */}
            <svg
              viewBox="0 0 20 20"
              className="pointer-events-none absolute -left-5 bottom-0 hidden h-5 w-5 text-white sm:block"
              aria-hidden="true"
            >
              <path d="M20 0v20H0c11 0 20-9 20-20z" fill="currentColor" />
            </svg>
            <svg
              viewBox="0 0 20 20"
              className="pointer-events-none absolute -right-5 bottom-0 hidden h-5 w-5 text-white sm:block"
              aria-hidden="true"
            >
              <path d="M0 0v20h20C9 20 0 11 0 0z" fill="currentColor" />
            </svg>

            <div className="flex items-stretch justify-between gap-1">
              {DOCK_TABS.map((tab) => {
                const active = tab.match(location.pathname);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigate(tab.to)}
                    aria-current={active ? 'page' : undefined}
                    className="group relative flex min-w-0 flex-1 flex-col items-center gap-1.5 rounded-xl px-1 pb-2 pt-1 text-center transition-colors"
                  >
                    <span className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <DockIcon id={tab.id} />
                    </span>
                    <span
                      className={`w-full truncate text-[9px] font-semibold leading-tight sm:text-[12px] ${
                        active ? 'text-[#4736FE]' : 'text-slate-700 group-hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </span>
                    {active && (
                      <span className="absolute bottom-0 left-1/2 h-[3px] w-10 -translate-x-1/2 rounded-full bg-[#4736FE] sm:w-12" />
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
