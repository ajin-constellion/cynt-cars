import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BadgeCheck, ChevronDown, ShieldCheck, Star } from 'lucide-react';
import SafeImage from './SafeImage';
import { BUY_CARS } from '../data/cyntCarsData';

const HERO_PHOTO =
  'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=80';

const AVATARS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=96&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&q=80',
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const scrollTo = (hash) => {
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function HeroSection({ onOpenCar }) {
  const navigate = useNavigate();
  const featuredCar = BUY_CARS[0];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#3F2FFE] via-[#4332FE] to-[#4736FE] text-white">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-[0.35]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#6A5CFF] opacity-50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-120px] right-[30%] h-72 w-72 rounded-full bg-lime/20 blur-3xl"
        aria-hidden="true"
      />
      {/* Diagonal lime slash */}
      <div
        className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[46%] bg-lime/90 lg:block"
        style={{ clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0 100%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:min-h-[540px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pb-16 lg:pt-16">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 max-w-[600px]">
          <motion.div variants={item} className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-[11.5px] font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              India’s trusted car marketplace
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[11.5px] font-bold text-brand-900">
              Up to ₹2.5 lakh off
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-5 font-display text-[64px] font-bold leading-[0.88] tracking-[-0.02em] sm:text-[84px] lg:text-[104px]"
          >
            Buy and
            <br />
            <span className="relative inline-block">
              sell cars
              <svg
                viewBox="0 0 280 18"
                className="absolute -bottom-2 left-0 h-3 w-[92%] text-lime sm:-bottom-3 sm:h-4"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M4 12C60 4 180 2 276 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.7, duration: 0.7, ease: 'easeInOut' }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-[470px] text-[15px] leading-relaxed text-white/80 sm:text-base">
            Welcome to <span className="font-semibold text-white">Cynt Cars</span> — where buying, selling and financing a
            car feels refreshingly simple. Fair prices, 200+ quality checks and free doorstep service, all in one place.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              onClick={() => navigate('/buy-used-car')}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-[14.5px] font-bold text-brand-900 shadow-[0_14px_34px_-10px_rgba(158,240,26,0.75)] transition-colors hover:bg-white"
            >
              Explore cars
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
            <motion.button
              type="button"
              onClick={() => navigate('/sell-used-cars')}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Sell your car
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.button>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {AVATARS.map((src, i) => (
                  <SafeImage
                    key={src}
                    src={src}
                    alt={`Happy Cynt Cars customer ${i + 1}`}
                    className="h-9 w-9 rounded-full ring-2 ring-brand-300"
                    fallback="linear-gradient(135deg, #9EF01A, #4736FE)"
                  />
                ))}
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[10.5px] font-bold text-brand-400 ring-2 ring-brand-300">
                  18k+
                </span>
              </div>
              <div className="text-[12.5px] leading-tight">
                <p className="flex items-center gap-1 font-bold text-white">
                  4.6
                  <Star className="h-3.5 w-3.5 fill-lime text-lime" />
                  <span className="font-medium text-white/70">/ 5</span>
                </p>
                <p className="text-white/65">from 12,400+ happy owners</p>
              </div>
            </div>

            <div className="hidden h-9 w-px bg-white/20 sm:block" />

            <div className="flex items-center gap-2 text-[12.5px] font-medium text-white/80">
              <ShieldCheck className="h-5 w-5 text-lime" />
              12-month warranty
              <span className="text-white/35">·</span>
              5-day returns
            </div>
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto w-full max-w-[560px] lg:mx-0 lg:max-w-none lg:justify-self-end"
        >
          <div className="relative lg:-mr-6 xl:-mr-10">
            {/* Soft glow under photo */}
            <div className="absolute -inset-4 rounded-[32px] bg-brand-900/20 blur-2xl" aria-hidden="true" />

            <SafeImage
              src={HERO_PHOTO}
              alt="Driver enjoying a smooth highway drive in a modern car cabin"
              eager
              className="relative h-[280px] w-full rounded-[28px] shadow-[0_30px_60px_-20px_rgba(13,10,58,0.6)] sm:h-[340px] lg:h-[420px] lg:rounded-l-[32px] lg:rounded-r-none lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"
              imgClassName="object-cover object-center"
              fallback="linear-gradient(135deg, #2417B0 0%, #4736FE 55%, #0D0A3A 100%)"
            />

            {/* Floating: assured chip */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-3 top-4 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-brand-900 shadow-card sm:right-5 sm:top-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime">
                <BadgeCheck className="h-[18px] w-[18px] text-brand-900" />
              </span>
              <span className="leading-tight">
                <span className="block text-[12.5px] font-bold">Cynt Assured</span>
                <span className="block text-[10.5px] font-medium text-slate-500">200+ quality checks</span>
              </span>
            </motion.div>

            {/* Floating: price card */}
            <motion.button
              type="button"
              onClick={() => onOpenCar?.(featuredCar, 'used')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              aria-label={`View this week’s steal: ${featuredCar.year} ${featuredCar.name}`}
              className="absolute bottom-4 left-3 rounded-2xl bg-white p-3.5 text-left text-brand-900 shadow-card sm:bottom-6 sm:left-6"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">This week’s steal</p>
              <p className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-[26px] font-bold leading-none text-brand-900">₹5.84 L</span>
                <span className="text-[12px] font-medium text-slate-400 line-through">₹6.26 L</span>
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-lime-600">
                <span className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-bold text-brand-900">New</span>
                Maruti Suzuki Swift VXi · Mumbai
              </p>
            </motion.button>
          </div>

          {/* Scroll hint */}
          <motion.button
            type="button"
            onClick={() => scrollTo('#buy')}
            aria-label="Scroll to buy cars"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-8 left-1/2 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/25 lg:inline-flex"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
