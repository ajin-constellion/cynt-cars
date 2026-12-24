import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  HeartPulse,
  MapPin,
  Play,
  QrCode,
  ShieldCheck,
  Smartphone,
  Star,
} from 'lucide-react';
import SafeImage from './SafeImage';
import SnapCarousel from './SnapCarousel';
import Reveal from './Reveal';
import { PROMO_BANNERS, TESTIMONIALS } from '../data/cyntCarsData';

/* -------------------------------------------------------------------------- */
/* Promo carousel — 3-slide centered peek with active scale + arrows + dots    */
/* -------------------------------------------------------------------------- */
const PROMO_THEMES = {
  blue: {
    card: 'bg-gradient-to-br from-brand-300 via-[#4030FE] to-brand-500 text-white',
    eyebrow: 'text-lime',
    text: 'text-white/80',
    stat: 'bg-lime text-brand-900',
    cta: 'bg-white text-brand-400 hover:bg-lime hover:text-brand-900',
    fade: 'linear-gradient(90deg, #4433FE 0%, rgba(68,51,254,0.78) 55%, rgba(36,23,176,0.1) 100%)',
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
  const slides = PROMO_BANNERS.slice(0, 3);
  const [active, setActive] = useState(0);
  const count = slides.length;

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

  const offsetFor = (i) => {
    let diff = (i - active + count) % count;
    if (diff > count / 2) diff -= count;
    return diff;
  };

  const go = (direction) => setActive((prev) => (prev + direction + count) % count);

  const edgeArrow =
    'absolute top-1/2 z-30 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-[0_8px_20px_-6px_rgba(13,10,58,0.35)] transition hover:bg-brand-300 hover:text-white sm:h-10 sm:w-10';

  return (
    <section id="offers" className="scroll-mt-32 bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Offers &amp; highlights</span>
            <h2 className="mt-2 font-sans text-[22px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[26px]">
              More reasons to <span className="text-brand-300">choose Cynt</span>
            </h2>
          </div>
          <p className="max-w-[340px] text-[13px] leading-relaxed text-slate-500">
            Handpicked offers across buying, selling, loans and service — swipe through and grab the one made for you.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-5">
          <div className="relative flex h-[310px] items-center justify-center overflow-hidden sm:h-[292px]">
            {slides.map((banner, i) => {
              const theme = PROMO_THEMES[banner.theme] ?? PROMO_THEMES.blue;
              const offset = offsetFor(i);
              const isActive = offset === 0;
              return (
                <article
                  key={banner.id}
                  onClick={() => {
                    if (!isActive) setActive(i);
                  }}
                  style={{
                    transform: `translateX(${offset * 64}%) scale(${isActive ? 1 : 0.88})`,
                    opacity: isActive ? 1 : 0.55,
                    zIndex: isActive ? 20 : 10,
                  }}
                  aria-hidden={!isActive}
                  className={`absolute h-[280px] w-[82%] shrink-0 overflow-hidden rounded-[26px] p-5 transition-all duration-500 ease-out sm:h-[264px] sm:w-[64%] sm:p-6 lg:w-[56%] ${
                    isActive ? 'cursor-default' : 'cursor-pointer'
                  } ${theme.card}`}
                >
                  <SafeImage
                    src={banner.image}
                    alt={banner.title}
                    className="absolute inset-y-0 right-0 w-[58%]"
                    imgClassName="object-cover"
                    fallback="linear-gradient(135deg, #2417B0, #4736FE)"
                  />
                  <div className="absolute inset-0" style={{ background: theme.fade }} aria-hidden="true" />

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

                  <div className="relative mt-7 max-w-[78%] sm:mt-6 sm:max-w-[60%]">
                    <h3 className="font-sans text-[22px] font-bold leading-[1.08] tracking-tight sm:text-[26px]">
                      {banner.title}
                    </h3>
                    <p className={`mt-2 hidden text-[12.5px] leading-relaxed sm:block ${theme.text}`}>{banner.text}</p>
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBannerCta(banner.id);
                      }}
                      className={`mt-3.5 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold transition-colors ${theme.cta}`}
                    >
                      {banner.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous offer"
              className={`${edgeArrow} left-[calc(50%-41%)] -translate-x-1/2 sm:left-[calc(50%-32%)] lg:left-[calc(50%-28%)]`}
            >
              <ArrowLeft className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next offer"
              className={`${edgeArrow} right-[calc(50%-41%)] translate-x-1/2 sm:right-[calc(50%-32%)] lg:right-[calc(50%-28%)]`}
            >
              <ArrowRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Offer slides">
            {slides.map((banner, i) => (
              <button
                key={banner.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`Go to offer ${i + 1}: ${banner.eyebrow}`}
                onClick={() => setActive(i)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  active === i ? 'scale-125 bg-brand-300' : 'bg-slate-300 hover:bg-brand-300/60'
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
/* CrashFree India by Cynt Cars — rounded banner                               */
/* -------------------------------------------------------------------------- */
const CRASHFREE_STATS = [
  { value: '200', label: 'Free car health camps every month' },
  { value: '10L', label: 'Safer kilometres driven' },
  { value: '1Cr+', label: 'Road-safety pledges taken' },
  { value: '0', label: 'Our goal: zero road deaths' },
];

export function CrashFreeBanner({ onOpenAction }) {
  return (
    <section id="crashfree" className="relative scroll-mt-32 bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-500 via-brand-300 to-brand-400 px-6 py-8 text-white sm:px-9 sm:py-9">
            <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-20" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[#6A5CFF] opacity-60 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-lime/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-lime/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime ring-1 ring-inset ring-lime/30">
                  <HeartPulse className="h-3.5 w-3.5" />
                  CSR initiative
                </span>
                <h2 className="mt-3 font-sans text-[24px] font-bold leading-[1.08] tracking-tight sm:text-[30px]">
                  CrashFree India by Cynt Cars
                </h2>
                <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-white/80">
                  CrashFree India is Cynt Cars’ promise to make every journey safer — free car health camps, safe-driver
                  training and first-responder kits for highway communities.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenAction?.('pledge')}
                    className="inline-flex items-center gap-2 rounded-xl bg-lime px-5 py-2.5 text-[13px] font-bold text-brand-900 transition hover:bg-white"
                  >
                    Take the safety pledge
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    to="/about#crashfree"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-white/15"
                  >
                    Our CrashFree story
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4 sm:gap-x-4">
                {CRASHFREE_STATS.map((stat) => (
                  <div key={stat.label} className="border-l-2 border-lime/60 pl-4">
                    <p className="font-sans text-[30px] font-bold leading-none text-lime sm:text-[34px]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 max-w-[160px] text-[11.5px] leading-snug text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* What motivates us — 7 horizontal review cards with monogram avatar          */
/* -------------------------------------------------------------------------- */
const initialsOf = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-32 bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <SnapCarousel
            ariaLabel="customer testimonials"
            trackClassName="!gap-5"
            header={
              <div>
                <h2 className="font-sans text-[22px] font-bold tracking-tight text-slate-900 sm:text-[26px]">
                  What motivates us
                </h2>
                <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-slate-500">
                  <span className="inline-flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-lime-500 text-lime-500" />
                    ))}
                  </span>
                  <span className="font-bold text-slate-900">4.6 / 5</span>
                  from 42,000+ verified reviews across India
                </p>
              </div>
            }
          >
            {TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="snap-start-item flex w-[280px] shrink-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 sm:w-[316px] sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-bold text-slate-900">{t.name}</p>
                    <p className="mt-0.5 truncate text-[11.5px] font-medium text-slate-500">
                      {t.city} · {t.car}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < t.rating ? 'fill-lime-500 text-lime-500' : 'fill-slate-200 text-slate-200'
                          }`}
                        />
                      ))}
                    </span>
                  </div>
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[13px] font-bold text-white"
                    aria-hidden="true"
                  >
                    {initialsOf(t.name)}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-[13px] leading-relaxed text-slate-600">“{t.quote}”</p>

                <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-[11px] font-semibold text-slate-400">
                  <BadgeCheck className="h-3.5 w-3.5 text-brand-300" />
                  {t.tag} · Verified Cynt customer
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
/* Trust banner — laurel 4.6 + 42K+ ratings, pin codes, 3 stats                */
/* -------------------------------------------------------------------------- */
function Laurel({ flip = false }) {
  const leaves = [
    [17, 10, 34],
    [12, 17, -34],
    [16, 25, 34],
    [11, 33, -34],
    [15, 41, 34],
    [12, 48, -34],
  ];
  return (
    <svg
      viewBox="0 0 28 58"
      className={`h-12 w-6 shrink-0 text-slate-400 ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path d="M22 5C9 15 9 43 22 53" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {leaves.map(([cx, cy, rot], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="4.2"
          ry="1.9"
          transform={`rotate(${rot} ${cx} ${cy})`}
          fill="currentColor"
          opacity="0.8"
        />
      ))}
    </svg>
  );
}

const TRUST_STATS = [
  { value: '1.2 Lakh+', label: 'Cars sold' },
  { value: '140+', label: 'Cynt hubs' },
  { value: '38', label: 'Cities' },
];

export function TrustBanner() {
  return (
    <section className="bg-white pb-6 pt-0 sm:pb-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <div className="rounded-3xl bg-[#F4F6FA] px-5 py-5 sm:px-7 sm:py-6">
            <div className="grid items-center gap-5 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_repeat(3,0.8fr)]">
              <div className="flex items-center gap-2 sm:gap-3">
                <Laurel />
                <div className="text-center">
                  <p className="font-sans text-[34px] font-bold leading-none text-slate-900">4.6</p>
                  <span className="mt-1 inline-flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-lime-500 text-lime-500" />
                    ))}
                  </span>
                </div>
                <Laurel flip />
                <div>
                  <p className="text-[15px] font-bold leading-tight text-slate-900">42K+ Ratings</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-slate-500">on Google &amp; App Store</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand-300">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[18px] font-bold leading-none text-slate-900">10,000+</p>
                  <p className="mt-1 text-[12px] text-slate-500">pin codes served</p>
                </div>
              </div>

              {TRUST_STATS.map((stat) => (
                <div key={stat.label} className="lg:border-l lg:border-slate-200 lg:pl-5">
                  <p className="font-sans text-[24px] font-bold leading-none text-slate-900">{stat.value}</p>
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
/* Download Cynt Cars app — light #F5F6FF card, blue road curve + QR + phone   */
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
    <section id="app" className="scroll-mt-32 bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#F5F6FF] px-5 py-8 sm:px-8 sm:py-9 lg:px-12">
            {/* Sweeping blue road curve */}
            <svg
              viewBox="0 0 640 380"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-0 right-0 h-[90%] w-[78%] sm:w-[58%]"
              aria-hidden="true"
            >
              <path
                d="M-20 330 C 140 250, 300 350, 660 190"
                fill="none"
                stroke="rgba(71,54,254,0.10)"
                strokeWidth="96"
                strokeLinecap="round"
              />
              <path
                d="M-20 330 C 140 250, 300 350, 660 190"
                fill="none"
                stroke="rgba(71,54,254,0.35)"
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

            <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              {/* Copy */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-300 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                  <Smartphone className="h-3.5 w-3.5" />
                  Cynt Cars app
                </span>
                <h2 className="mt-3 font-sans text-[26px] font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-[32px] lg:text-[36px]">
                  Download Cynt Cars app now
                </h2>
                <p className="mt-3 max-w-[460px] text-[14px] leading-relaxed text-slate-600">
                  Track your order live, unlock app-only price drops, pay challans and book doorstep service — all from
                  your pocket.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNotify?.('Google Play link is ready — scan the QR code or visit cyntcars.com/app to download.')
                    }
                    className="inline-flex items-center gap-2.5 rounded-2xl bg-slate-900 px-5 py-3 text-white transition hover:bg-brand-300"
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
                    className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-slate-900 transition hover:border-brand-300 hover:text-brand-300"
                  >
                    <Smartphone className="h-5 w-5" />
                    <span className="text-left leading-tight">
                      <span className="block text-[9.5px] font-medium uppercase tracking-[0.12em] text-slate-500">
                        Download on the
                      </span>
                      <span className="block text-[14px] font-bold">App Store</span>
                    </span>
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-lime-500 text-lime-500" />
                    <span className="font-bold text-slate-900">4.8</span> on Play Store
                  </span>
                  <span className="hidden h-4 w-px bg-slate-300 sm:block" />
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-brand-300" />
                    100% secure payments
                  </span>
                  <span className="hidden h-4 w-px bg-slate-300 sm:block" />
                  <span>12 Lakh+ downloads</span>
                </div>
              </div>

              {/* Phone + QR mockup */}
              <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center gap-4 sm:gap-6 lg:justify-end">
                <div className="relative z-20 hidden shrink-0 rounded-3xl bg-white p-3.5 text-brand-900 shadow-[0_24px_50px_-24px_rgba(13,10,58,0.45)] sm:block">
                  <div className="rounded-2xl border-2 border-dashed border-brand-100 p-2">
                    <QrArt className="h-[104px] w-[104px]" />
                  </div>
                  <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-bold text-slate-900">
                    <QrCode className="h-3.5 w-3.5 text-brand-300" />
                    Scan to download
                  </p>
                  <p className="mt-0.5 text-center text-[10px] font-medium text-slate-400">cyntcars.com/app</p>
                </div>

                <div className="relative z-10 w-[196px] shrink-0 rounded-[2.5rem] border-[7px] border-slate-900 bg-slate-900 shadow-[0_30px_60px_-24px_rgba(13,10,58,0.5)] sm:w-[212px]">
                  <div className="relative overflow-hidden rounded-[2rem] bg-[#F7F7FF]">
                    <div className="absolute left-1/2 top-1.5 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-slate-900" />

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

                    <div className="-mt-2 space-y-2.5 rounded-t-2xl bg-[#F7F7FF] px-3.5 pb-4 pt-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-slate-900">Cars for you</p>
                        <span className="rounded-full bg-lime px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wide text-brand-900">
                          ₹2.5 L off
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-sm">
                        <SafeImage
                          src="https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=420&q=80"
                          alt="Maruti Suzuki Swift on the Cynt Cars app"
                          className="h-[78px] w-full rounded-xl"
                          fallback="linear-gradient(135deg, #4736FE, #2417B0)"
                        />
                        <div className="mt-2 flex items-end justify-between gap-1.5 px-0.5">
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold leading-tight text-slate-900">
                              Maruti Suzuki Swift VXi
                            </p>
                            <p className="text-[8.5px] font-medium text-slate-400">2021 · 32,450 km · Petrol</p>
                          </div>
                          <p className="shrink-0 whitespace-nowrap font-display text-[17px] font-bold leading-none text-brand-400">₹5.84 L</p>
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
                              i === 0 ? 'bg-brand-300 text-white' : 'bg-white text-slate-900'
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

                      <div className="flex items-center justify-between rounded-xl bg-slate-900 px-2.5 py-2 text-white">
                        <span className="text-[8.5px] font-semibold">Order tracking · Live</span>
                        <span className="rounded-full bg-lime px-1.5 py-0.5 text-[8px] font-bold text-brand-900">
                          On the way
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function PromoAndImpact({ onOpenAction, onNotify }) {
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
