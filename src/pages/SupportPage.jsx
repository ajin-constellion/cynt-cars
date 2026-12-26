import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Car,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  HelpCircle,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { FAQ_DATA, RC_DEMOS, RC_STEPS } from '../data/siteData';

const FAQ_CATEGORIES = ['All', 'Buying', 'Selling', 'Loans', 'Insurance & Challan', 'Services'];

const SUB_NAV = [
  { to: '/faqs', label: 'FAQs', icon: HelpCircle },
  { to: '/rc-transfer', label: 'RC transfer status', icon: Car },
  { to: '/contact', label: 'Contact us', icon: Mail },
];

const INPUT_CLASS =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[13px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100';
const LABEL_CLASS = 'mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400';

const PAGE_META = {
  faqs: {
    eyebrow: 'Help centre',
    title: 'Questions?',
    highlight: 'We have answers.',
    description:
      'Everything you need to know about buying, selling, financing and caring for your car with Mynt — searchable in seconds, written in plain language.',
    crumb: 'FAQs',
    asideTitle: 'Still need a hand?',
    asideText: 'Our support team is available 24×7 on phone and email — average response time under 5 minutes.',
  },
  rc: {
    eyebrow: 'RC transfer tracker',
    title: 'Track your',
    highlight: 'RC transfer',
    description:
      'Follow your car’s registration transfer live — from document verification to RTO submission and smart-card RC dispatch. Enter your registration number or Mynt order ID to begin.',
    crumb: 'RC transfer status',
    asideTitle: 'Free RC transfer',
    asideText: 'Every car bought or sold with Mynt includes end-to-end RC transfer handled by our RTO desk.',
  },
  contact: {
    eyebrow: 'Contact us',
    title: 'We’re here,',
    highlight: '24×7.',
    description:
      'Call, email or write to us about a booking, a car check report, an EMI application or a service appointment. Real people, quick answers, no phone trees.',
    crumb: 'Contact us',
    asideTitle: 'Grievance redressal',
    asideText: 'Email grievances@myntcars.com with your order reference. We respond within 48 hours, and unresolved matters can be escalated to nodal@myntcars.com.',
  },
};

/* -------------------------------------------------------------------------- */
/* FAQs                                                                        */
/* -------------------------------------------------------------------------- */
function FaqView() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(FAQ_DATA[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_DATA.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (q && !`${item.q} ${item.a} ${item.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, category]);

  const clear = () => {
    setQuery('');
    setCategory('All');
  };

  return (
    <section className="bg-[#F7F7FF] py-10 sm:py-14">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <Reveal>
              <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search questions — e.g. RC transfer, EMI, challan, warranty…"
                    aria-label="Search FAQs"
                    className="h-12 w-full rounded-full border border-slate-200 bg-[#F7F7FF] pl-11 pr-4 text-[13.5px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:bg-white focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div className="scrollbar-none -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
                  {FAQ_CATEGORIES.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        aria-pressed={active}
                        className={`shrink-0 rounded-full border px-4 py-2 text-[12.5px] font-semibold transition ${
                          active
                            ? 'border-brand-300 bg-brand-300 text-white shadow-pill'
                            : 'border-slate-200 bg-white text-brand-900/75 hover:border-brand-300 hover:text-brand-400'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <div className="mt-4 flex items-center justify-between gap-2 px-1">
              <p className="text-[12.5px] font-medium text-slate-500">
                Showing <span className="font-bold text-brand-900">{filtered.length}</span> of {FAQ_DATA.length} questions
                {category !== 'All' ? ` in ${category}` : ''}
                {query.trim() ? ` for “${query.trim()}”` : ''}
              </p>
              {(query.trim() || category !== 'All') && (
                <button
                  type="button"
                  onClick={clear}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-400 transition hover:text-brand-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Clear
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="mt-4 rounded-3xl border border-dashed border-brand-200 bg-white px-6 py-12 text-center">
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                  <HelpCircle className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-[30px] font-bold text-brand-900">No answers match that search</h3>
                <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-slate-500">
                  Try a shorter phrase like “loan”, “insurance” or “transfer”, or send us your question directly.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <button type="button" onClick={clear} className="btn-primary !px-6">
                    <RotateCcw className="h-4 w-4" /> Reset search
                  </button>
                  <Link to="/contact" className="btn-ghost !px-6">
                    Ask our team
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {filtered.map((item, index) => {
                  const open = openId === item.id;
                  return (
                    <Reveal key={item.id} delay={Math.min(index, 6) * 0.03}>
                      <div
                        className={`overflow-hidden rounded-2xl border bg-white transition ${
                          open ? 'border-brand-300 shadow-card' : 'border-brand-100/80 hover:border-brand-200'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenId(open ? '' : item.id)}
                          aria-expanded={open}
                          aria-controls={`faq-panel-${item.id}`}
                          className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
                        >
                          <span className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 inline-flex h-6 shrink-0 items-center rounded-full px-2 text-[10px] font-bold uppercase tracking-wide ${
                                open ? 'bg-brand-300 text-white' : 'bg-brand-25 text-brand-400'
                              }`}
                            >
                              {item.category}
                            </span>
                            <span className="text-[14px] font-bold leading-snug text-brand-900">{item.q}</span>
                          </span>
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                              open ? 'rotate-180 bg-brand-300 text-white' : 'bg-brand-25 text-brand-400'
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              id={`faq-panel-${item.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="border-t border-dashed border-slate-200 px-4 py-4 text-[13px] leading-relaxed text-slate-600 sm:px-5">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>

          {/* Side help */}
          <Reveal delay={0.1}>
            <div className="space-y-4 lg:sticky lg:top-44">
              <div className="rounded-3xl bg-brand-900 p-6 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-lime/15 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-lime ring-1 ring-inset ring-lime/30">
                  <ShieldCheck className="h-3.5 w-3.5" /> 24×7 support
                </span>
                <h3 className="mt-3 font-display text-[32px] font-bold leading-[0.95]">Can’t find your answer?</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/70">
                  Call us toll-free on 1800-267-1111 or send a message — we usually reply within 5 minutes on chat and one
                  business day on email.
                </p>
                <div className="mt-4 space-y-2 text-[12.5px]">
                  <a href="tel:18002671111" className="flex items-center gap-2 font-semibold text-white transition hover:text-lime">
                    <Phone className="h-4 w-4 text-lime" /> 1800-267-1111
                  </a>
                  <a href="mailto:hello@myntcars.com" className="flex items-center gap-2 font-semibold text-white transition hover:text-lime">
                    <Mail className="h-4 w-4 text-lime" /> hello@myntcars.com
                  </a>
                </div>
                <Link to="/contact" className="btn-lime mt-5 w-full !py-3">
                  Contact us <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">
                  <BadgeCheck className="h-4 w-4" /> Popular help topics
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['RC transfer', 'Car loan', 'Challan', 'Insurance', 'Warranty', 'Test drive', 'Sell my car'].map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        setCategory('All');
                        setQuery(topic);
                      }}
                      className="rounded-full bg-brand-25 px-3 py-1.5 text-[12px] font-semibold text-brand-400 transition hover:bg-brand-300 hover:text-white"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* RC Transfer tracker                                                         */
/* -------------------------------------------------------------------------- */
const RC_DEMO_COUNTS = {
  'MYNT-RC-2026-0142': 4,
  'MH 02 AB 1234': 6,
  'KL 07 CX 2026': 2,
};

function hashStr(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) hash = (hash * 33 + input.charCodeAt(i)) >>> 0;
  return hash;
}

function RcTransferView() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [phase, setPhase] = useState('idle'); // idle | loading | result
  const [result, setResult] = useState(null);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const track = (e) => {
    if (e) e.preventDefault();
    const clean = value.toUpperCase().replace(/\s+/g, ' ').trim();
    if (clean.length < 6) {
      setError('Enter a registration number or Mynt order ID, e.g. MYNT-RC-2026-0142.');
      return;
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    setError('');
    setPhase('loading');
    timerRef.current = setTimeout(() => {
      const completed = RC_DEMO_COUNTS[clean] ?? Math.min(6, 1 + (hashStr(clean) % 6));
      const submittedDaysAgo = completed === 6 ? 24 : 3 + (hashStr(clean) % 9);
      const eta = new Date();
      eta.setDate(eta.getDate() + Math.max(0, (6 - completed) * 4));
      const etaLabel = eta.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      setResult({
        query: clean,
        completed,
        submittedDaysAgo,
        etaLabel,
        isOrder: clean.startsWith('MYNT-'),
      });
      setPhase('result');
      if (!clean.startsWith('MYNT-')) setValue(clean);
    }, 650);
  };

  const pickDemo = (demo) => {
    setValue(demo.id);
    setError('');
  };

  const currentStep = result && result.completed < RC_STEPS.length ? RC_STEPS[result.completed] : null;
  const progressPct = result ? Math.round((result.completed / RC_STEPS.length) * 100) : 0;

  return (
    <section className="bg-[#F7F7FF] py-10 sm:py-14">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7">
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-[32px] font-bold leading-none text-brand-900">Track RC transfer status</h2>
                    <p className="mt-1 text-[12.5px] font-medium text-slate-500">
                      Enter your registration number or Mynt order ID to see a live timeline.
                    </p>
                  </div>
                </div>

                <form onSubmit={track} noValidate className="mt-5">
                  <label htmlFor="rc-query" className={LABEL_CLASS}>
                    Registration number or Mynt order ID
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
                      <input
                        id="rc-query"
                        type="text"
                        value={value}
                        onChange={(e) => {
                          setValue(e.target.value.toUpperCase());
                          setError('');
                        }}
                        placeholder="e.g. MYNT-RC-2026-0142 or MH 02 AB 1234"
                        className={`${INPUT_CLASS} !h-12 !pl-10 tracking-[0.04em]`}
                      />
                    </div>
                    <button type="submit" disabled={phase === 'loading'} className="btn-primary shrink-0 !px-7 !py-3.5 disabled:cursor-wait disabled:opacity-80">
                      {phase === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Checking…
                        </>
                      ) : (
                        <>
                          Track status <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                  {error && <p className="mt-1.5 text-[11.5px] font-medium text-red-500">{error}</p>}

                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Try a demo</span>
                    {RC_DEMOS.map((demo) => (
                      <button
                        key={demo.id}
                        type="button"
                        onClick={() => pickDemo(demo)}
                        title={demo.hint}
                        className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition ${
                          value === demo.id
                            ? 'border-brand-300 bg-brand-300 text-white'
                            : 'border-slate-200 bg-white text-brand-900 hover:border-brand-300 hover:text-brand-400'
                        }`}
                      >
                        {demo.id}
                      </button>
                    ))}
                  </div>
                </form>
              </div>

              <div className="rounded-2xl bg-brand-25/70 p-4">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">
                  <Clock className="h-4 w-4" /> Typical timeline
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">
                  RC transfers usually complete in <span className="font-bold text-brand-900">18 – 28 days</span> depending
                  on your RTO. You’ll get SMS and email updates at every step, and we handle the follow-ups.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {phase === 'result' && result && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"
          >
            {/* Timeline */}
            <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="eyebrow">Transfer status</span>
                  <h2 className="mt-3 font-display text-[34px] font-bold leading-none text-brand-900">{result.query}</h2>
                  <p className="mt-1.5 text-[12.5px] font-medium text-slate-500">
                    {result.isOrder ? 'Mynt order ID' : 'Vehicle registration number'} · Submitted {result.submittedDaysAgo} days ago
                  </p>
                </div>
                <span
                  className={`rounded-full px-3.5 py-2 text-[11.5px] font-bold ${
                    result.completed === 6
                      ? 'bg-lime text-brand-900'
                      : 'bg-brand-25 text-brand-400'
                  }`}
                >
                  {result.completed === 6 ? 'Completed' : `${result.completed} of ${RC_STEPS.length} steps done`}
                </span>
              </div>

              <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-brand-25">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${result.completed === 6 ? 'bg-lime-500' : 'bg-brand-300'}`}
                />
              </div>

              <ol className="mt-6 space-y-0">
                {RC_STEPS.map((step, index) => {
                  const done = index < result.completed;
                  const current = index === result.completed && result.completed < RC_STEPS.length;
                  const last = index === RC_STEPS.length - 1;
                  return (
                    <li key={step.id} className="relative flex gap-4 pb-6 last:pb-0">
                      {!last && (
                        <span
                          className={`absolute left-[17px] top-9 h-[calc(100%-28px)] w-0.5 ${
                            done ? 'bg-lime-500' : 'bg-slate-200'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${
                          done
                            ? 'bg-lime-500 text-brand-900'
                            : current
                              ? 'bg-brand-300 text-white ring-4 ring-brand-100'
                              : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {done ? <CheckCircle2 className="h-5 w-5" /> : current ? <Loader2 className="h-4 w-4 animate-spin" /> : index + 1}
                      </span>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className={`text-[14px] font-bold ${done || current ? 'text-brand-900' : 'text-slate-400'}`}>
                            {step.label}
                          </p>
                          {done && (
                            <span className="rounded-full bg-[#F3FCE4] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-lime-600">
                              Done
                            </span>
                          )}
                          {current && (
                            <span className="rounded-full bg-brand-25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-400">
                              In progress
                            </span>
                          )}
                          {!done && !current && (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                              Pending
                            </span>
                          )}
                        </div>
                        <p className={`mt-1 text-[12px] leading-relaxed ${done || current ? 'text-slate-500' : 'text-slate-400'}`}>
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Summary */}
            <div className="space-y-4">
              <div className="rounded-3xl bg-brand-900 p-6 text-white">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-lime">
                  {result.completed === 6 ? 'Transfer complete' : 'What’s happening now'}
                </p>
                <h3 className="mt-2 font-display text-[34px] font-bold leading-[0.95]">
                  {result.completed === 6 ? 'New RC delivered — all done!' : currentStep?.label}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/70">
                  {result.completed === 6
                    ? 'Your registration certificate has been dispatched to the registered address. The transfer is now closed.'
                    : `${currentStep?.desc} We’ll notify you as soon as this step is complete.`}
                </p>
                <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-[12.5px]">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-white/60">Current step</dt>
                    <dd className="font-bold text-white">
                      {result.completed === 6 ? 'Completed' : `${result.completed + 1} of ${RC_STEPS.length}`}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-white/60">Estimated completion</dt>
                    <dd className="font-bold text-lime">{result.completed === 6 ? 'Delivered' : result.etaLabel}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-white/60">RC transfer fee</dt>
                    <dd className="font-bold text-white">₹0 · included with Mynt</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">
                  <ShieldCheck className="h-4 w-4" /> Documents on file
                </p>
                <ul className="mt-3 space-y-2.5 text-[12.5px] font-medium text-brand-900">
                  {['Form 29 & 30 (transfer forms)', 'Seller NOC & ID proof', 'Buyer KYC & address proof', 'Insurance & PUC copies'].map((doc) => (
                    <li key={doc} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-600" /> {doc}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-400 transition hover:text-brand-300">
                  Need help with your transfer? <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Contact                                                                     */
/* -------------------------------------------------------------------------- */
const CONTACT_TOPICS = [
  'Buying a car',
  'Selling my car',
  'Car loan / EMI',
  'Car insurance',
  'Challan payment',
  'RC transfer status',
  'Existing booking / order',
  'Careers',
  'Partnership',
  'Something else',
];

function ContactView() {
  const { notify } = useApp();
  const [searchParams] = useSearchParams();
  const topicParam = searchParams.get('topic');
  const defaultTopic = CONTACT_TOPICS.includes(topicParam) ? topicParam : 'Buying a car';
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: defaultTopic,
    orderId: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    if (CONTACT_TOPICS.includes(topicParam)) {
      setForm((prev) => ({ ...prev, topic: topicParam }));
    }
  }, [topicParam]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const submit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (form.phone.replace(/\D/g, '').length !== 10) nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    if (form.message.trim().length < 10) nextErrors.message = 'Tell us a little more (at least 10 characters).';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const id = `MYNT-SUP-${Math.floor(10000 + Math.random() * 89999)}`;
    setTicket({ id, name: form.name, topic: form.topic, email: form.email });
    notify?.(`Message received — ticket ${id}. We’ll reply to ${form.email} within one business day.`);
  };

  const reset = () => {
    setTicket(null);
    setForm({ name: '', email: '', phone: '', topic: defaultTopic, orderId: '', message: '' });
    setErrors({});
  };

  return (
    <section className="bg-[#F7F7FF] py-10 sm:py-14">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Form */}
          <Reveal>
            <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7">
              {ticket ? (
                <div className="py-6 text-center">
                  <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime text-brand-900">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h2 className="mt-4 font-display text-[38px] font-bold leading-none text-brand-900">Message received!</h2>
                  <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-slate-500">
                    Thanks, {ticket.name.split(' ')[0]}. Your ticket <span className="font-bold text-brand-900">{ticket.id}</span>{' '}
                    for “{ticket.topic}” is with our team. We’ll reply to <span className="font-semibold text-brand-900">{ticket.email}</span>{' '}
                    within one business day — usually much sooner.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    <button type="button" onClick={reset} className="btn-primary !px-6">
                      <RotateCcw className="h-4 w-4" /> Send another message
                    </button>
                    <Link to="/faqs" className="btn-ghost !px-6">
                      Browse FAQs
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <span className="eyebrow">Write to us</span>
                  <h2 className="mt-3 font-display text-[36px] font-bold leading-none text-brand-900">Send us a message</h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                    Fill in a few details and the right team will get back to you. For urgent help, call 1800-267-1111.
                  </p>

                  <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className={LABEL_CLASS}>
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setField('name', e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className={INPUT_CLASS}
                      />
                      {errors.name && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className={LABEL_CLASS}>
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setField('email', e.target.value)}
                        placeholder="you@example.com"
                        className={INPUT_CLASS}
                      />
                      {errors.email && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className={LABEL_CLASS}>
                        Mobile number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        value={form.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        placeholder="10-digit mobile number"
                        className={INPUT_CLASS}
                      />
                      {errors.phone && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-topic" className={LABEL_CLASS}>
                        What is this about?
                      </label>
                      <select id="contact-topic" value={form.topic} onChange={(e) => setField('topic', e.target.value)} className={INPUT_CLASS}>
                        {CONTACT_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-order" className={LABEL_CLASS}>
                        Booking / order ID (optional)
                      </label>
                      <input
                        id="contact-order"
                        type="text"
                        value={form.orderId}
                        onChange={(e) => setField('orderId', e.target.value)}
                        placeholder="e.g. MYNT-1234 or MYNT-RC-2026-0142"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-message" className={LABEL_CLASS}>
                        Your message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setField('message', e.target.value)}
                        placeholder="Tell us what you need help with…"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-[13px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
                      />
                      {errors.message && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.message}</p>}
                    </div>
                  </div>

                  <button type="submit" className="btn-primary mt-5 w-full !py-3.5">
                    Send message <Send className="h-4 w-4" />
                  </button>
                  <p className="mt-2.5 text-center text-[11px] text-slate-400">
                    By submitting you agree to our{' '}
                    <Link to="/privacy-policy" className="font-semibold text-brand-400 hover:underline">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info cards */}
          <Reveal delay={0.08}>
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <a href="tel:18002671111" className="card-lift block rounded-3xl border border-brand-100 bg-white p-5 shadow-sm">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                    <Phone className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Call us 24×7</p>
                  <p className="mt-1 text-[15px] font-bold text-brand-900">1800-267-1111</p>
                  <p className="mt-1 text-[11.5px] font-medium text-slate-500">Toll-free · average wait under 2 min</p>
                </a>
                <a href="mailto:hello@myntcars.com" className="card-lift block rounded-3xl border border-brand-100 bg-white p-5 shadow-sm">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Email us</p>
                  <p className="mt-1 text-[15px] font-bold text-brand-900">hello@myntcars.com</p>
                  <p className="mt-1 text-[11.5px] font-medium text-slate-500">Replies within one business day</p>
                </a>
              </div>

              <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Visit our HQ</p>
                    <p className="mt-1 text-[14px] font-bold text-brand-900">Mynt Cars Services Private Limited</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                      Mynt Tower, 4th Floor, Andheri East,
                      <br />
                      Mumbai, Maharashtra 400069
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-25 px-3 py-1 text-[11px] font-semibold text-brand-400">
                      <BadgeCheck className="h-3.5 w-3.5" /> 140+ Mynt hubs across 38 cities
                    </p>
                  </div>
                </div>
              </div>

              <div id="grievance" className="scroll-mt-32 rounded-3xl bg-brand-900 p-6 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-lime/15 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-lime ring-1 ring-inset ring-lime/30">
                  <ShieldCheck className="h-3.5 w-3.5" /> Grievance redressal
                </span>
                <h3 className="mt-3 font-display text-[30px] font-bold leading-[0.95]">Something didn’t go right?</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/70">
                  Tell us. Email your booking or order reference and we’ll respond within 48 hours. Unresolved matters can be
                  escalated to our Nodal Officer.
                </p>
                <div className="mt-4 space-y-2 text-[12.5px]">
                  <a href="mailto:grievances@myntcars.com" className="flex items-center gap-2 font-semibold text-white transition hover:text-lime">
                    <Mail className="h-4 w-4 text-lime" /> grievances@myntcars.com
                  </a>
                  <a href="mailto:nodal@myntcars.com" className="flex items-center gap-2 font-semibold text-white transition hover:text-lime">
                    <Mail className="h-4 w-4 text-lime" /> nodal@myntcars.com
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Shell                                                                       */
/* -------------------------------------------------------------------------- */
export default function SupportPage() {
  const { pathname } = useLocation();
  const view = pathname.startsWith('/rc-transfer') ? 'rc' : pathname.startsWith('/contact') ? 'contact' : 'faqs';
  const meta = PAGE_META[view];

  return (
    <>
      <PageHero
        eyebrow={meta.eyebrow}
        title={meta.title}
        highlight={meta.highlight}
        description={meta.description}
        breadcrumb={[{ label: meta.crumb }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <Phone className="h-3.5 w-3.5" /> {meta.asideTitle}
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-white/75">{meta.asideText}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a href="tel:18002671111" className="rounded-2xl bg-white/10 px-3 py-3 transition hover:bg-white/20">
                <p className="font-display text-[26px] font-bold leading-none text-lime">1800-267-1111</p>
                <p className="mt-1 text-[10.5px] font-medium text-white/75">Toll-free · 24×7</p>
              </a>
              <a href="mailto:hello@myntcars.com" className="rounded-2xl bg-white/10 px-3 py-3 transition hover:bg-white/20">
                <p className="font-display text-[22px] font-bold leading-none text-lime">hello@myntcars.com</p>
                <p className="mt-1 text-[10.5px] font-medium text-white/75">Replies in 1 business day</p>
              </a>
            </div>
          </div>
        }
      />

      {/* Sub navigation */}
      <div className="border-b border-brand-100 bg-white">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <nav aria-label="Support sections" className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 py-3">
            {SUB_NAV.map((item) => {
              const Icon = item.icon;
              const active = item.to === `/${view === 'rc' ? 'rc-transfer' : view}`;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition ${
                    active
                      ? 'bg-brand-300 text-white shadow-pill'
                      : 'bg-brand-25/70 text-brand-400 hover:bg-brand-25 hover:text-brand-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {view === 'faqs' && <FaqView />}
      {view === 'rc' && <RcTransferView />}
      {view === 'contact' && <ContactView />}
    </>
  );
}
