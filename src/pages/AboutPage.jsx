import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wrench,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import Reveal from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { CSR_PILLARS, CSR_STATS, FOOTER_STATS } from '../data/cyntCarsData';
import { MILESTONES } from '../data/siteData';

const PILLAR_ICONS = [Wrench, Users, HeartPulse];

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Radical transparency',
    text: 'Every price, inspection finding and fee is shared upfront. If a panel was repainted, you’ll know before you buy.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality without compromise',
    text: '200+ checks, a 12-month warranty and a 5-day money-back promise stand behind every Cynt Assured car.',
  },
  {
    icon: Target,
    title: 'One hub for car ownership',
    text: 'Buying, selling, loans, insurance, challans, RC transfer and servicing — all in one clutter-free place.',
  },
  {
    icon: Sparkles,
    title: 'Safer roads for everyone',
    text: 'CrashFree India is our CSR promise: free health camps, safe-driver training and first-responder kits across the country.',
  },
];

export default function AboutPage() {
  const { onOpenAction } = useApp();

  return (
    <>
      <PageHero
        eyebrow="About Cynt Cars"
        title="Better drives,"
        highlight="better lives."
        description="Cynt Cars is building India’s most trusted car marketplace — where buying, selling, financing and caring for a car feels refreshingly simple. Fair prices, 200+ quality checks and free doorstep service, all in one place."
        breadcrumb={[{ label: 'About Cynt Cars' }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-lime">Cynt at a glance</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {FOOTER_STATS.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white/10 px-3 py-3">
                  <p className="font-display text-[28px] font-bold leading-none text-lime">{stat.value}</p>
                  <p className="mt-1 text-[10.5px] font-medium text-white/75">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        }
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12.5px] font-bold text-brand-900">
          <MapPin className="h-4 w-4" />
          Serving 10,000+ pin codes across India
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white ring-1 ring-inset ring-white/20">
          <ShieldCheck className="h-4 w-4 text-lime" />
          Cynt Cars Services Private Limited
        </span>
      </PageHero>

      {/* Story + stats */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <span className="eyebrow">Our story</span>
              <h2 className="section-title mt-3">
                We started in 2019 with one <span className="text-brand-300">simple promise</span>
              </h2>
              <div className="mt-4 space-y-3.5 text-[14.5px] leading-relaxed text-slate-500">
                <p>
                  Buying a used car in India used to mean endless dealer visits, opaque prices and crossed fingers. We
                  thought it should feel as easy as ordering a cab — so we built Cynt Cars around three ideas: a fair
                  price, a car you can trust, and paperwork you never have to chase.
                </p>
                <p>
                  Today, Cynt Cars is a full-stack car marketplace. We buy, refurbish and sell certified pre-owned cars,
                  finance them through Cynt Capital, insure them with Cynt Insure, and keep them running with doorstep
                  service, challan payments, RC transfer and insurance renewal — all from one account.
                </p>
                <p>
                  Every Cynt Assured car clears 200+ quality checks, comes with a 12-month warranty and a 5-day
                  money-back promise. And through CrashFree India, our CSR mission, we give back to the roads we drive
                  on — with free car health camps, safe-driver training and first-responder kits in communities across
                  the country.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['1.2 Lakh+', 'cars sold'],
                  ['140+', 'Cynt hubs'],
                  ['38', 'cities'],
                  ['10,000+', 'pin codes served'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-brand-100 bg-brand-25/60 px-4 py-4">
                    <p className="font-display text-[32px] font-bold leading-none text-brand-900">{value}</p>
                    <p className="mt-1 text-[11.5px] font-medium text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative">
              <div className="relative overflow-hidden rounded-[32px] shadow-[0_30px_60px_-24px_rgba(13,10,58,0.45)]">
                <SafeImage
                  src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1100&q=80"
                  alt="A happy car owner handing over keys at a Cynt Cars hub"
                  className="h-[300px] w-full sm:h-[380px]"
                  fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-brand-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-wide text-brand-900">
                    <MapPin className="h-3.5 w-3.5" /> Cynt Tower · Mumbai
                  </span>
                  <p className="mt-3 max-w-sm font-display text-[34px] font-bold leading-[0.95]">
                    “A better drive should always be a safer one.”
                  </p>
                  <p className="mt-1.5 text-[12px] text-white/70">
                    Our founding belief — and the reason CrashFree India exists.
                  </p>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-4 top-6 hidden rounded-2xl border border-brand-100 bg-white p-4 shadow-card sm:block"
              >
                <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">Customer rating</p>
                <p className="mt-1 font-display text-[36px] font-bold leading-none text-brand-900">
                  4.6<span className="text-[18px] text-lime-500">★</span>
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-500">12,400+ verified reviews</p>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F7F7FF] py-14 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <span className="eyebrow bg-white">What we stand for</span>
            <h2 className="section-title mt-3">
              Four beliefs behind every <span className="text-brand-300">Cynt car</span>
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.06} className="h-full">
                  <div className="card-lift flex h-full flex-col rounded-3xl border border-brand-100 bg-white p-5">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                      <Icon className="h-[22px] w-[22px]" />
                    </span>
                    <h3 className="mt-4 font-display text-[27px] font-bold leading-none text-brand-900">{value.title}</h3>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-slate-500">{value.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CrashFree CSR */}
      <section id="crashfree" className="relative scroll-mt-32 overflow-hidden bg-brand-900 py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-20" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-brand-300/50 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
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
                CrashFree India is Cynt Cars’ promise to make every journey safer. Since 2021 we have inspected cars for
                free, trained drivers and equipped highway communities — because a better drive should always mean a
                safer one. CrashFree is funded by Cynt Cars as part of its CSR commitment, and every camp is free and open
                to every car owner.
              </p>

              <div className="mt-7 space-y-3">
                {CSR_PILLARS.map((pillar, i) => {
                  const Icon = PILLAR_ICONS[i] ?? ShieldCheck;
                  return (
                    <div
                      key={pillar.id}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-sm"
                    >
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime text-brand-900">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <p className="text-[13px] leading-relaxed text-white/75">
                        <span className="block text-[14px] font-semibold text-white">{pillar.title}</span>
                        {pillar.text}
                      </p>
                    </div>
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
                  to="/car-check"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Book a free car health check
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col justify-center">
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />
                <div className="relative flex items-center justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    CrashFree impact so far
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/15 px-2.5 py-1 text-[10.5px] font-bold text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Live
                  </span>
                </div>
                <div className="relative mt-6 grid gap-x-6 gap-y-7 sm:grid-cols-2">
                  {CSR_STATS.map((stat) => (
                    <div key={stat.id} className="border-l-2 border-lime/60 pl-4">
                      <p className="font-display text-[44px] font-bold leading-none text-lime sm:text-[50px]">
                        {stat.prefix}
                        {stat.decimals > 0 ? stat.value.toFixed(stat.decimals) : stat.value.toLocaleString('en-IN')}
                        {stat.suffix}
                      </p>
                      <p className="mt-2 max-w-[220px] text-[12.5px] leading-snug text-white/65">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <p className="relative mt-7 flex items-start gap-2 border-t border-white/10 pt-5 text-[11.5px] leading-relaxed text-white/50">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  Camps are free and open to every car owner, whatever you drive. Find the next camp near you at a Cynt hub
                  in your city.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Our journey</span>
            <h2 className="section-title mt-3">
              Milestones that shaped <span className="text-brand-300">Cynt Cars</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-500">
              From one hub in Mumbai to 140+ hubs serving 10,000+ pin codes — here are the moments that mattered.
            </p>
          </Reveal>

          <div className="relative mt-9">
            <div className="absolute left-[19px] top-2 hidden h-[calc(100%-16px)] w-0.5 bg-gradient-to-b from-brand-300 via-brand-200 to-lime sm:block" aria-hidden="true" />
            <ol className="space-y-4">
              {MILESTONES.map((milestone, index) => (
                <Reveal key={milestone.year} delay={index * 0.05}>
                  <li className="relative flex gap-4 sm:gap-6">
                    <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-300 font-display text-[13px] font-bold text-white shadow-pill ring-4 ring-white">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex flex-1 flex-col gap-1.5 rounded-3xl border border-brand-100 bg-[#F7F7FF] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                      <div>
                        <p className="font-display text-[24px] font-bold leading-none text-brand-900">{milestone.title}</p>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">{milestone.text}</p>
                      </div>
                      <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-brand-900 px-3.5 py-1.5 font-display text-[18px] font-bold leading-none text-lime">
                        {milestone.year}
                      </span>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F7F7FF] pb-16">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="grid gap-4 rounded-[32px] bg-brand-300 p-7 text-white sm:grid-cols-[1.2fr_0.8fr] sm:items-center sm:p-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-lime">Join the Cynt family</p>
              <h2 className="mt-2 font-display text-[38px] font-bold leading-[0.95] sm:text-[46px]">
                Ready to buy, sell or simply love your car more?
              </h2>
              <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-white/80">
                Explore 21,000+ inspected cars, get an instant quote for yours, or talk to our team about partnerships
                and careers.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 sm:justify-end">
              <Link to="/buy-used-car" className="btn-lime !px-6 !py-3.5">
                Explore cars <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
