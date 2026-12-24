import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { animate, motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  HeartPulse,
  Play,
  QrCode,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
  Wrench,
} from 'lucide-react';
import SafeImage from './SafeImage';
import SnapCarousel from './SnapCarousel';
import Reveal from './Reveal';
import {
  CSR_PILLARS,
  CSR_STATS,
  FOOTER_STATS,
  PROMO_BANNERS,
  TESTIMONIALS,
} from '../data/cyntCarsData';

/* -------------------------------------------------------------------------- */
/* Promo carousel — 3-card peek with dot pagination & lime accents             */
/* -------------------------------------------------------------------------- */
const PROMO_THEMES = {
  blue: {
    card: 'bg-gradient-to-br from-brand-300 via-[#4030FE] to-brand-500 text-white',
    eyebrow: 'text-lime',
    text: 'text-white/80',
    stat: 'bg-lime text-brand-900',
    cta: 'bg-white text-brand-400 hover:bg-lime hover:text-brand-900',
    fade: 'linear-gradient(90deg, #4433FE 0%, rgba(68,51,254,0.75) 55%, rgba(36,23,176,0.1) 100%)',
  },
  dark: {
    card: 'bg-gradient-to-br from-brand-900 via-[#15104f] to-brand-600 text-white',
    eyebrow: 'text-lime',
    text: 'text-white/70',
    stat: 'bg-lime text-brand-900',
    cta: 'bg-lime text-brand-900 hover:bg-white',
    fade: 'linear-gradient(90deg, #0D0A3A 0%, rgba(13,10,58,0.78) 55%, rgba(13,10,58,0.1) 100%)',
  },
  lime: {
    card: 'bg-gradient-to-br from-lime via-[#A9F23A] to-lime-400 text-brand-900',
    eyebrow: 'text-brand-500',
    text: 'text-brand-900/75',
    stat: 'bg-brand-900 text-lime',
    cta: 'bg-brand-900 text-white hover:bg-brand-300',
    fade: 'linear-gradient(90deg, #9EF01A 0%, rgba(158,240,26,0.8) 55%, rgba(158,240,26,0.1) 100%)',
  },
  light: {
    card: 'bg-gradient-to-br from-brand-25 via-[#F5F5FF] to-brand-100 text-brand-900',
    eyebrow: 'text-brand-300',
    text: 'text-slate-600',
    stat: 'bg-brand-300 text-white',
    cta: 'bg-brand-300 text-white hover:bg-brand-900',
    fade: 'linear-gradient(90deg, #EEF0FF 0%, rgba(238,240,255,0.85) 55%, rgba(201,204,255,0.1) 100%)',
  },
};

export function PromoCarousel({ onOpenAction }) {
  const navigate = useNavigate();
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const count = PROMO_BANNERS.length;

  const handleBannerCta = (bannerId) => {
    if (bannerId === 'assured') {
      navigate('/buy-used-car?assured=1');
    } else if (bannerId === 'sell-24') {
      navigate('/sell-used-cars');
    } else if (bannerId === 'loans') {
      navigate('/loans#emi');
    } else if (bannerId === 'service') {
      onOpenAction?.('manage-service');
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setActive(0);
      return;
    }
    // Map scroll progress evenly across the dots so every banner is reachable
    // even though the cards are wider than a third of the viewport.
    const progress = el.scrollLeft / maxScroll;
    setActive(Math.max(0, Math.min(count - 1, Math.round(progress * (count - 1)))));
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (index) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = count > 1 ? (maxScroll * index) / (count - 1) : 0;
    el.scrollTo({ left: target, behavior: 'smooth' });
    setActive(index);
  };

  return (
    <section id="offers" className="scroll-mt-32 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Offers &amp; highlights</span>
            <h2 className="section-title mt-3">
              More reasons to <span className="text-brand-300">choose Cynt</span>
            </h2>
          </div>
          <p className="max-w-[340px] text-[13.5px] leading-relaxed text-slate-500">
            Handpicked offers across buying, selling, loans and service — swipe through and grab the one made for you.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            role="region"
            aria-label="Cynt Cars offers and highlights"
            tabIndex={0}
            className="scrollbar-none -mx-4 flex gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0"
          >
            {PROMO_BANNERS.map((banner) => {
              const theme = PROMO_THEMES[banner.theme] ?? PROMO_THEMES.blue;
              return (
                <article
                  key={banner.id}
                  className={`snap-start-item relative flex h-[330px] w-[86%] shrink-0 flex-col justify-between overflow-hidden rounded-[30px] p-6 shadow-card sm:h-[300px] sm:w-[62%] sm:p-7 lg:w-[43%] ${theme.card}`}
                >
                  {/* Photo side */}
                  <SafeImage
                    src={banner.image}
                    alt={banner.title}
                    className="absolute inset-y-0 right-0 w-[58%]"
                    imgClassName="object-cover"
                    fallback="linear-gradient(135deg, #2417B0, #4736FE)"
                  />
                  <div className="absolute inset-0" style={{ background: theme.fade }} aria-hidden="true" />

                  {/* Decorative lime ring */}
                  <span
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full border-[14px] border-lime/50"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <p className={`text-[11px] font-bold uppercase tracking-[0.16em] ${theme.eyebrow}`}>
                      {banner.eyebrow}
                    </p>
                    <span className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold shadow-sm ${theme.stat}`}>
                      {banner.stat}
                    </span>
                  </div>

                  <div className="relative max-w-[78%] sm:max-w-[60%]">
                    <h3 className="font-display text-[32px] font-bold leading-[0.95] sm:text-[36px]">{banner.title}</h3>
                    <p className={`mt-2.5 hidden text-[12.5px] leading-relaxed sm:block ${theme.text}`}>{banner.text}</p>
                    <button
                      type="button"
                      onClick={() => handleBannerCta(banner.id)}
                      className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-bold transition-colors ${theme.cta}`}
                    >
                      {banner.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Dot pagination */}
          <div className="mt-3 flex items-center justify-center gap-2" role="tablist" aria-label="Offer slides">
            {PROMO_BANNERS.map((banner, i) => (
              <button
                key={banner.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`Go to offer ${i + 1}: ${banner.eyebrow}`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active === i ? 'w-8 bg-brand-300' : 'w-2 bg-brand-200 hover:bg-brand-300/60'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* CrashFree India CSR banner with animated odometer counters                  */
/* -------------------------------------------------------------------------- */
const PILLAR_ICONS = [Wrench, Users, HeartPulse];

function Odometer({ value, decimals = 0, prefix = '', suffix = '', start }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [start, value]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-IN');

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function CrashFreeBanner({ onOpenAction }) {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  return (
    <section id="crashfree" className="relative scroll-mt-32 overflow-hidden bg-brand-900 py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-brand-300/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-lime/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Copy + pillars */}
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-lime/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime ring-1 ring-inset ring-lime/30">
              <HeartPulse className="h-3.5 w-3.5" />
              CrashFree India · CSR initiative
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[0.95] sm:text-5xl lg:text-[54px]">
              Safer roads start
              <br />
              in your <span className="text-lime">driveway.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-white/70">
              CrashFree India is Cynt Cars’ promise to make every journey safer. We inspect cars for free, train
              drivers and equip highway communities — because a better drive should always mean a safer one.
            </p>

            <div className="mt-7 space-y-3">
              {CSR_PILLARS.map((pillar, i) => {
                const Icon = PILLAR_ICONS[i] ?? ShieldCheck;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: i * 0.08, duration: 0.45 }}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-sm"
                  >
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime text-brand-900">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <p className="text-[13px] leading-relaxed text-white/75">
                      <span className="block text-[14px] font-semibold text-white">{pillar.title}</span>
                      {pillar.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={() => onOpenAction?.('pledge')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-lime !px-7 !py-3.5"
              >
                Take the safety pledge
                <ArrowRight className="h-4 w-4" />
              </motion.button>
              <Link
                to="/about#crashfree"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Our CrashFree story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.12} className="flex flex-col justify-center">
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                  CrashFree impact so far
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/15 px-2.5 py-1 text-[10.5px] font-bold text-lime">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-lime" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
                  </span>
                  Live
                </span>
              </div>

              <div ref={statsRef} className="relative mt-6 grid gap-x-6 gap-y-7 sm:grid-cols-2">
                {CSR_STATS.map((stat) => (
                  <div key={stat.id} className="border-l-2 border-lime/60 pl-4">
                    <p className="font-display text-[46px] font-bold leading-none text-lime sm:text-[54px]">
                      <Odometer
                        value={stat.value}
                        decimals={stat.decimals}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        start={statsInView}
                      />
                    </p>
                    <p className="mt-2 max-w-[220px] text-[12.5px] leading-snug text-white/65">{stat.label}</p>
                  </div>
                ))}
              </div>

              <p className="relative mt-7 flex items-start gap-2 border-t border-white/10 pt-5 text-[11.5px] leading-relaxed text-white/50">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                CrashFree India is funded by Cynt Cars as part of its CSR commitment. Camps are free and open to every
                car owner, whatever you drive.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Testimonials — 7-card horizontal scroll                                     */
/* -------------------------------------------------------------------------- */
export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-32 bg-[#F7F7FF] py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal>
          <SnapCarousel
            ariaLabel="customer testimonials"
            trackClassName="-mx-1 px-1"
            header={
              <div>
                <span className="eyebrow">Real owners, real stories</span>
                <h2 className="section-title mt-3">
                  Loved by <span className="text-brand-300">18,000+</span> car owners
                </h2>
                <p className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-medium text-slate-500">
                  <span className="inline-flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-lime-500 text-lime-500" />
                    ))}
                  </span>
                  <span className="font-bold text-brand-900">4.6 / 5</span>
                  from 12,400+ verified reviews across India
                </p>
              </div>
            }
          >
            {TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="snap-start-item flex w-[290px] shrink-0 flex-col rounded-3xl border border-brand-100/70 bg-white p-5 shadow-[0_14px_36px_-24px_rgba(13,10,58,0.35)] transition-shadow duration-300 hover:shadow-card sm:w-[340px]"
              >
                <div className="flex items-center gap-3">
                  <SafeImage
                    src={t.avatar}
                    alt={t.name}
                    className="h-12 w-12 shrink-0 rounded-full ring-2 ring-brand-25"
                    fallback="linear-gradient(135deg, #4736FE, #9EF01A)"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-bold text-brand-900">{t.name}</p>
                    <p className="truncate text-[11.5px] font-medium text-slate-500">
                      {t.city} · {t.car}
                    </p>
                  </div>
                  <span className="ml-auto inline-flex shrink-0 items-center gap-0.5 rounded-full bg-brand-25 px-2.5 py-1 text-[11px] font-bold text-brand-400">
                    {t.rating}.0
                    <Star className="h-3 w-3 fill-lime-500 text-lime-500" />
                  </span>
                </div>

                <span className="mt-4 inline-flex w-fit items-center rounded-full bg-[#F3FCE4] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-lime-600">
                  {t.tag}
                </span>

                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-slate-600">“{t.quote}”</p>

                <div className="mt-4 flex items-center gap-1.5 border-t border-dashed border-slate-200 pt-3.5 text-[11px] font-semibold text-slate-400">
                  <BadgeCheck className="h-3.5 w-3.5 text-brand-300" />
                  Verified Cynt customer
                </div>
              </article>
            ))}
          </SnapCarousel>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Trust & Scale — 4.6★ banner                                                 */
/* -------------------------------------------------------------------------- */
export function TrustBanner() {
  return (
    <section className="bg-white pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-brand-100 bg-gradient-to-r from-brand-25 via-white to-brand-25 px-5 py-7 sm:px-8 sm:py-8">
            <div
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-lime/30 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-6 lg:grid-cols-[1.05fr_repeat(4,1fr)]">
              <div>
                <span className="eyebrow bg-white">Trust &amp; scale</span>
                <p className="mt-3 font-display text-[34px] font-bold leading-[0.95] text-brand-900 sm:text-[38px]">
                  India trusts Cynt
                  <br />
                  with its car moments
                </p>
              </div>

              <div className="flex items-center gap-4">
                <p className="font-display text-[54px] font-bold leading-none text-brand-300">4.6★</p>
                <div>
                  <span className="inline-flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-lime-500 text-lime-500" />
                    ))}
                  </span>
                  <p className="mt-1 text-[12px] font-medium leading-snug text-slate-500">
                    12,400+ verified
                    <br />
                    customer reviews
                  </p>
                </div>
              </div>

              {FOOTER_STATS.filter((s) => s.value !== '4.6★').map((stat, i) => (
                <div key={stat.label} className={i > 0 ? 'lg:border-l lg:border-brand-100 lg:pl-6' : ''}>
                  <p className="font-display text-[40px] font-bold leading-none text-brand-900">{stat.value}</p>
                  <p className="mt-1.5 text-[12px] font-medium text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Download Cynt Cars app — curved road SVG + QR + phone mockup                */
/* -------------------------------------------------------------------------- */
const QR_SIZE = 21;
const QR_CELLS = (() => {
  const cells = [];
  const inFinder = (r, c) => {
    const zones = [
      [0, 0],
      [0, QR_SIZE - 7],
      [QR_SIZE - 7, 0],
    ];
    return zones.some(([zr, zc]) => r >= zr && r < zr + 7 && c >= zc && c < zc + 7);
  };
  const finderOn = (r, c) => {
    const zones = [
      [0, 0],
      [0, QR_SIZE - 7],
      [QR_SIZE - 7, 0],
    ];
    for (const [zr, zc] of zones) {
      if (r >= zr && r < zr + 7 && c >= zc && c < zc + 7) {
        const rr = r - zr;
        const cc = c - zc;
        const outer = rr === 0 || rr === 6 || cc === 0 || cc === 6;
        const inner = rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4;
        return outer || inner;
      }
    }
    return false;
  };
  for (let r = 0; r < QR_SIZE; r += 1) {
    for (let c = 0; c < QR_SIZE; c += 1) {
      if (inFinder(r, c)) {
        if (finderOn(r, c)) cells.push([r, c]);
      } else if ((r * 7 + c * 13 + ((r * c) % 5) * 3 + (r ^ c)) % 3 === 0) {
        cells.push([r, c]);
      }
    }
  }
  return cells;
})();

function QrArt({ className = '' }) {
  return (
    <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} className={className} role="img" aria-label="QR code to download the Cynt Cars app">
      <rect width={QR_SIZE} height={QR_SIZE} fill="#fff" />
      {QR_CELLS.map(([r, c]) => (
        <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0D0A3A" />
      ))}
    </svg>
  );
}

export function AppDownloadBanner({ onNotify }) {
  return (
    <section id="app" className="scroll-mt-32 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-300 via-[#4030FE] to-brand-500 px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
            {/* Decorations */}
            <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-25" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[#6A5CFF] opacity-60 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 right-1/3 h-56 w-56 rounded-full bg-lime/25 blur-3xl"
              aria-hidden="true"
            />

            {/* Curved road */}
            <svg
              viewBox="0 0 640 380"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-0 right-0 h-[85%] w-[62%] opacity-90 [mask-image:linear-gradient(to_right,transparent_0%,#000_28%)] sm:w-[52%]"
              aria-hidden="true"
            >
              <path
                d="M-20 330 C 140 250, 300 350, 660 190"
                fill="none"
                stroke="rgba(255,255,255,0.13)"
                strokeWidth="92"
                strokeLinecap="round"
              />
              <path
                d="M-20 330 C 140 250, 300 350, 660 190"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="4"
              />
              <path
                d="M-20 330 C 140 250, 300 350, 660 190"
                fill="none"
                stroke="#9EF01A"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="26 22"
                className="animate-road-dash"
              />
            </svg>

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              {/* Copy */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-900">
                  <Smartphone className="h-3.5 w-3.5" />
                  Cynt Cars app
                </span>
                <h2 className="mt-4 font-display text-[44px] font-bold leading-[0.92] sm:text-[56px] lg:text-[62px]">
                  Download Cynt Cars
                  <br />
                  app now
                </h2>
                <p className="mt-4 max-w-[460px] text-[14.5px] leading-relaxed text-white/80">
                  Track your order live, unlock app-only price drops, pay challans and book doorstep service — all from
                  your pocket.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNotify?.('Google Play link is ready — scan the QR code or visit cyntcars.com/app to download.')
                    }
                    className="inline-flex items-center gap-2.5 rounded-2xl bg-brand-900 px-5 py-3 text-white transition hover:bg-white hover:text-brand-400"
                  >
                    <Play className="h-5 w-5 fill-current" />
                    <span className="text-left leading-tight">
                      <span className="block text-[9.5px] font-medium uppercase tracking-[0.12em] opacity-70">
                        Get it on
                      </span>
                      <span className="block text-[14px] font-bold">Google Play</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNotify?.('App Store link is ready — scan the QR code or visit cyntcars.com/app to download.')
                    }
                    className="inline-flex items-center gap-2.5 rounded-2xl border border-white/30 bg-white/10 px-5 py-3 text-white backdrop-blur-sm transition hover:bg-white hover:text-brand-400"
                  >
                    <Smartphone className="h-5 w-5" />
                    <span className="text-left leading-tight">
                      <span className="block text-[9.5px] font-medium uppercase tracking-[0.12em] opacity-70">
                        Download on the
                      </span>
                      <span className="block text-[14px] font-bold">App Store</span>
                    </span>
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-white/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-lime text-lime" />
                    <span className="font-bold text-white">4.8</span> on Play Store
                  </span>
                  <span className="hidden h-4 w-px bg-white/25 sm:block" />
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-lime" />
                    100% secure payments
                  </span>
                  <span className="hidden h-4 w-px bg-white/25 sm:block" />
                  <span>12 Lakh+ downloads</span>
                </div>
              </div>

              {/* Phone + QR mockup */}
              <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center gap-4 sm:gap-6 lg:justify-end">
                {/* QR card */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-20 hidden shrink-0 rounded-3xl bg-white p-3.5 text-brand-900 shadow-[0_24px_50px_-18px_rgba(13,10,58,0.6)] sm:block"
                >
                  <div className="rounded-2xl border-2 border-dashed border-brand-100 p-2">
                    <QrArt className="h-[104px] w-[104px]" />
                  </div>
                  <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-bold text-brand-900">
                    <QrCode className="h-3.5 w-3.5 text-brand-300" />
                    Scan to download
                  </p>
                  <p className="mt-0.5 text-center text-[10px] font-medium text-slate-400">cyntcars.com/app</p>
                </motion.div>

                {/* Phone */}
                <motion.div
                  animate={{ y: [0, 10, 0], rotate: [-3.5, -2, -3.5] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-[196px] shrink-0 rounded-[2.5rem] border-[7px] border-brand-900 bg-brand-900 shadow-[0_30px_60px_-18px_rgba(13,10,58,0.7)] sm:w-[212px]"
                >
                  <div className="relative overflow-hidden rounded-[2rem] bg-[#F7F7FF]">
                    {/* Notch */}
                    <div className="absolute left-1/2 top-1.5 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-brand-900" />

                    {/* App header */}
                    <div className="bg-brand-300 px-3.5 pb-4 pt-7 text-white">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-[19px] font-bold leading-none">
                          Cynt<span className="ml-0.5 font-medium opacity-90">Cars</span>
                        </span>
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[10px] font-bold">
                          AS
                        </span>
                      </div>
                      <div className="mt-3 flex h-8 items-center gap-1.5 rounded-full bg-white px-2.5 text-[10px] font-medium text-slate-400">
                        <span className="h-2 w-2 rounded-full border-2 border-brand-300" />
                        Search Swift, Creta…
                      </div>
                    </div>

                    {/* App body */}
                    <div className="-mt-2 space-y-2.5 rounded-t-2xl bg-[#F7F7FF] px-3.5 pb-4 pt-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-brand-900">Cars for you</p>
                        <span className="rounded-full bg-lime px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wide text-brand-900">
                          ₹2.5 L off
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-sm">
                        <SafeImage
                          src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=420&q=80"
                          alt="Maruti Suzuki Swift on the Cynt Cars app"
                          className="h-[78px] w-full rounded-xl"
                          fallback="linear-gradient(135deg, #4736FE, #2417B0)"
                        />
                        <div className="mt-2 flex items-end justify-between px-0.5">
                          <div>
                            <p className="text-[10px] font-bold leading-tight text-brand-900">
                              Maruti Suzuki Swift VXi
                            </p>
                            <p className="text-[8.5px] font-medium text-slate-400">2021 · 32,450 km · Petrol</p>
                          </div>
                          <p className="font-display text-[17px] font-bold leading-none text-brand-400">₹5.84 L</p>
                        </div>
                        <div className="mt-2 flex gap-1.5">
                          <span className="flex-1 rounded-full bg-brand-25 py-1.5 text-center text-[8.5px] font-bold text-brand-400">
                            EMI ₹11,240
                          </span>
                          <span className="flex-1 rounded-full bg-brand-300 py-1.5 text-center text-[8.5px] font-bold text-white">
                            Book now
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5">
                        {['Buy', 'Sell', 'Loans'].map((label, i) => (
                          <div
                            key={label}
                            className={`rounded-xl px-1 py-2 text-center text-[8.5px] font-bold ${
                              i === 0 ? 'bg-brand-300 text-white' : 'bg-white text-brand-900'
                            }`}
                          >
                            <span
                              className={`mx-auto mb-1 block h-4 w-4 rounded-md ${
                                i === 0 ? 'bg-lime' : i === 1 ? 'bg-brand-100' : 'bg-[#F3FCE4]'
                              }`}
                            />
                            {label}
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between rounded-xl bg-brand-900 px-2.5 py-2 text-white">
                        <span className="text-[8.5px] font-semibold">Order tracking · Live</span>
                        <span className="rounded-full bg-lime px-1.5 py-0.5 text-[8px] font-bold text-brand-900">
                          On the way
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function PromoAndImpact({ onOpenAction, onOpenEmi, onNotify }) {
  return (
    <>
      <PromoCarousel onOpenAction={onOpenAction} />
      <CrashFreeBanner onOpenAction={onOpenAction} />
      <Testimonials />
      <TrustBanner />
      <AppDownloadBanner onNotify={onNotify} />
    </>
  );
}
