import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Calculator,
  Car,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Percent,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { LOAN_ELIGIBILITY, LOAN_PRODUCTS, NEW_CITIES, formatINR, formatLakh } from '../data/siteData';

const TAB_ICONS = { used: Car, against: Banknote, personal: Sparkles };

const INPUT_CLASS =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[13px] font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100';
const LABEL_CLASS = 'mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400';

function calcEmi(principal, annualRate, years) {
  const n = years * 12;
  const r = annualRate / 12 / 100;
  if (n <= 0) return { emi: 0, total: 0, interest: 0 };
  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const total = emi * n;
  return { emi, total, interest: total - principal };
}

export default function LoansPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { notify } = useApp();

  const tabParam = searchParams.get('tab');
  const product = LOAN_PRODUCTS.find((p) => p.tab === tabParam) || LOAN_PRODUCTS[0];
  const tab = product.tab;

  const [amount, setAmount] = useState(product.amount.default);
  const [rate, setRate] = useState(product.rate);
  const [years, setYears] = useState(product.tenure.default);
  const [checks, setChecks] = useState([]);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: 'Mumbai',
    income: '',
    employment: 'Salaried',
    amount: product.amount.default,
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [appRef, setAppRef] = useState('');

  // Reset calculator + application defaults whenever the product tab changes
  useEffect(() => {
    setAmount(product.amount.default);
    setRate(product.rate);
    setYears(product.tenure.default);
    setForm((prev) => ({ ...prev, amount: product.amount.default }));
    setAppRef('');
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  const switchTab = (nextTab) => {
    const next = new URLSearchParams(searchParams);
    next.set('tab', nextTab);
    setSearchParams(next, { replace: true });
  };

  const principal = Math.round(amount * 100000);
  const result = useMemo(() => calcEmi(principal, rate, years), [principal, rate, years]);
  const principalShare = result.total > 0 ? Math.round((principal / result.total) * 100) : 100;

  const toggleCheck = (id) => {
    setChecks((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const allEligible = checks.length === LOAN_ELIGIBILITY.length;

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const submitApplication = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length !== 10) nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    const income = Number(String(form.income).replace(/[^\d]/g, ''));
    if (!income || income < 10000) nextErrors.income = 'Enter your monthly income (minimum ₹10,000).';
    if (!form.consent) nextErrors.consent = 'Please accept the consent to proceed.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const ref = `MYNT-LN-${Math.floor(10000 + Math.random() * 89999)}`;
    setAppRef(ref);
    notify?.(`Application ${ref} received — a Mynt Capital advisor will call you within 10 minutes.`);
  };

  return (
    <>
      <PageHero
        eyebrow="Mynt Finance · Mynt Capital"
        title="Car loans that"
        highlight="fit your budget"
        description="Used car loans, loans against your car and personal loans — transparent rates, zero hidden charges and paperless approval in 60 seconds. Whatever your car dream looks like, there’s a Mynt loan built for it."
        breadcrumb={[{ label: 'Car loans' }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <BadgeCheck className="h-3.5 w-3.5" /> Why Mynt Capital
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ['10.99%', 'p.a. onwards'],
                ['60 sec', 'in-principle approval'],
                ['40+', 'lender partners'],
                ['₹0', 'hidden charges'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/10 px-3 py-3">
                  <p className="font-display text-[28px] font-bold leading-none text-lime">{value}</p>
                  <p className="mt-1 text-[10.5px] font-medium text-white/75">{label}</p>
                </div>
              ))}
            </div>
          </div>
        }
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12.5px] font-bold text-brand-900">
          <Percent className="h-4 w-4" />
          EMI from ₹6,999/month
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white ring-1 ring-inset ring-white/20">
          <ShieldCheck className="h-4 w-4 text-lime" />
          100% paperless · doorstep document pickup
        </span>
      </PageHero>

      {/* Tabs */}
      <section className="bg-white pt-10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="grid gap-3 sm:grid-cols-3" role="tablist" aria-label="Loan products">
            {LOAN_PRODUCTS.map((p) => {
              const Icon = TAB_ICONS[p.tab] ?? Wallet;
              const active = p.tab === tab;
              return (
                <button
                  key={p.tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchTab(p.tab)}
                  className={`relative overflow-hidden rounded-3xl border p-5 text-left transition ${
                    active
                      ? 'border-brand-300 bg-brand-300 text-white shadow-card-hover'
                      : 'border-brand-100 bg-[#F7F7FF] text-brand-900 hover:border-brand-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                        active ? 'bg-white/15 text-lime' : 'bg-white text-brand-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        active ? 'bg-lime text-brand-900' : 'bg-white text-brand-400'
                      }`}
                    >
                      {p.rateLabel}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-[30px] font-bold leading-none">{p.title}</h2>
                  <p className={`mt-2 text-[12.5px] leading-relaxed ${active ? 'text-white/75' : 'text-slate-500'}`}>
                    {p.tagline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Product highlights */}
          <section className="bg-white pt-8">
            <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
              <div className="grid gap-3 rounded-3xl border border-brand-100 bg-brand-25/60 p-5 sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
                {product.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 rounded-2xl bg-white px-4 py-3.5 shadow-sm">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime text-brand-900">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-[12.5px] font-semibold leading-snug text-brand-900">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* EMI calculator + charges */}
          <section id="emi" className="scroll-mt-32 bg-white py-10 sm:py-12">
            <span id="calculator" className="block scroll-mt-32" aria-hidden="true" />
            <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                {/* Calculator */}
                <Reveal>
                  <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                          <Calculator className="h-5 w-5" />
                        </span>
                        <div>
                          <h2 className="font-display text-[32px] font-bold leading-none text-brand-900">
                            {product.title} EMI calculator
                          </h2>
                          <p className="mt-1 text-[12px] font-medium text-slate-500">
                            Move the sliders to see your monthly EMI update instantly.
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#F3FCE4] px-3 py-1.5 text-[11px] font-bold text-lime-600">
                        {product.rateLabel}
                      </span>
                    </div>

                    <div className="mt-6 grid gap-5 sm:grid-cols-3">
                      <div className="rounded-2xl bg-brand-25/60 p-4">
                        <div className="flex items-center justify-between">
                          <label htmlFor="emi-amount" className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                            Loan amount
                          </label>
                          <span className="font-display text-[24px] font-bold leading-none text-brand-900">
                            {formatLakh(amount)}
                          </span>
                        </div>
                        <input
                          id="emi-amount"
                          type="range"
                          min={product.amount.min}
                          max={product.amount.max}
                          step={product.amount.min < 1 ? 0.25 : 0.5}
                          value={amount}
                          onChange={(e) => setAmount(Number(e.target.value))}
                          className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-200 accent-brand-300"
                        />
                        <div className="mt-1.5 flex justify-between text-[10.5px] font-semibold text-slate-400">
                          <span>{formatLakh(product.amount.min)}</span>
                          <span>{formatLakh(product.amount.max)}</span>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-brand-25/60 p-4">
                        <div className="flex items-center justify-between">
                          <label htmlFor="emi-rate" className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                            Interest rate
                          </label>
                          <span className="font-display text-[24px] font-bold leading-none text-brand-900">
                            {rate.toFixed(2)}%
                          </span>
                        </div>
                        <input
                          id="emi-rate"
                          type="range"
                          min={product.rate}
                          max={product.rate + 7}
                          step={0.05}
                          value={rate}
                          onChange={(e) => setRate(Number(e.target.value))}
                          className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-200 accent-brand-300"
                        />
                        <div className="mt-1.5 flex justify-between text-[10.5px] font-semibold text-slate-400">
                          <span>{product.rate}%</span>
                          <span>{(product.rate + 7).toFixed(2)}%</span>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-brand-25/60 p-4">
                        <div className="flex items-center justify-between">
                          <label htmlFor="emi-years" className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                            Tenure
                          </label>
                          <span className="font-display text-[24px] font-bold leading-none text-brand-900">
                            {years} {years === 1 ? 'year' : 'years'}
                          </span>
                        </div>
                        <input
                          id="emi-years"
                          type="range"
                          min={product.tenure.min}
                          max={product.tenure.max}
                          step={1}
                          value={years}
                          onChange={(e) => setYears(Number(e.target.value))}
                          className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-200 accent-brand-300"
                        />
                        <div className="mt-1.5 flex justify-between text-[10.5px] font-semibold text-slate-400">
                          <span>{product.tenure.min} yr</span>
                          <span>{product.tenure.max} yrs</span>
                        </div>
                      </div>
                    </div>

                    {/* Result */}
                    <div className="mt-6 grid gap-4 rounded-3xl bg-brand-900 p-5 text-white sm:grid-cols-[1fr_1fr] sm:p-6">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-lime">Your monthly EMI</p>
                        <p className="mt-2 font-display text-[56px] font-bold leading-none text-white sm:text-[64px]">
                          {formatINR(result.emi)}
                        </p>
                        <p className="mt-2 text-[12px] text-white/65">
                          for {years} {years === 1 ? 'year' : 'years'} at {rate.toFixed(2)}% p.a. on {formatINR(principal)}
                        </p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5 text-[13px]">
                          <span className="text-white/65">Principal amount</span>
                          <span className="font-bold text-white">{formatINR(principal)}</span>
                        </div>
                        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5 text-[13px]">
                          <span className="text-white/65">Total interest</span>
                          <span className="font-bold text-lime">{formatINR(result.interest)}</span>
                        </div>
                        <div className="flex items-center justify-between gap-3 text-[13px]">
                          <span className="text-white/65">Total payable</span>
                          <span className="font-bold text-white">{formatINR(result.total)}</span>
                        </div>
                        <div className="pt-1">
                          <div className="flex h-2.5 overflow-hidden rounded-full bg-white/15">
                            <span className="h-full rounded-l-full bg-lime" style={{ width: `${principalShare}%` }} />
                            <span className="h-full rounded-r-full bg-brand-300" style={{ width: `${100 - principalShare}%` }} />
                          </div>
                          <div className="mt-1.5 flex justify-between text-[10.5px] font-semibold text-white/60">
                            <span>Principal {principalShare}%</span>
                            <span>Interest {100 - principalShare}%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {['used', 'against', 'personal'].map((t) => {
                        const preset = LOAN_PRODUCTS.find((p) => p.tab === t);
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => switchTab(t)}
                            className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition ${
                              tab === t
                                ? 'border-brand-300 bg-brand-300 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-400'
                            }`}
                          >
                            {preset.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>

                {/* Rates & charges */}
                <Reveal delay={0.08}>
                  <div
                    id="partners"
                    className="flex h-full scroll-mt-32 flex-col rounded-3xl border border-brand-100 bg-[#F7F7FF] p-5 sm:p-7"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-400 shadow-sm">
                        <FileText className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-[30px] font-bold leading-none text-brand-900">Rates &amp; charges</h2>
                        <p className="mt-1 text-[12px] font-medium text-slate-500">{product.title} · transparent pricing</p>
                      </div>
                    </div>

                    <dl className="mt-5 flex-1 divide-y divide-brand-100/80 overflow-hidden rounded-2xl bg-white">
                      {product.charges.map(([label, value]) => (
                        <div key={label} className="flex items-start justify-between gap-4 px-4 py-3 text-[12.5px]">
                          <dt className="font-medium text-slate-500">{label}</dt>
                          <dd className="text-right font-bold text-brand-900">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <p className="mt-4 flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-500">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                      All charges are disclosed before disbursal. Mynt Capital is an in-house NBFC and works with 40+ lender
                      partners to get you the best rate.
                    </p>
                    <a href="#apply" className="btn-primary mt-5 w-full !py-3">
                      Apply for {product.title}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Eligibility + Application */}
          <section id="eligibility" className="scroll-mt-32 bg-[#F7F7FF] py-10 sm:py-12">
            <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <Reveal>
                  <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7">
                    <span className="eyebrow">30-second eligibility check</span>
                    <h2 className="mt-3 font-display text-[34px] font-bold leading-none text-brand-900">
                      Do you qualify? Tick all that apply.
                    </h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                      This is an indicative checklist. Final eligibility depends on your credit profile and lender policy.
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {LOAN_ELIGIBILITY.map((item) => {
                        const checked = checks.includes(item.id);
                        return (
                          <li key={item.id}>
                            <label
                              className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 transition ${
                                checked
                                  ? 'border-lime-500/50 bg-[#F3FCE4]'
                                  : 'border-slate-200 bg-white hover:border-brand-300'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleCheck(item.id)}
                                className="peer sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${
                                  checked ? 'border-lime-600 bg-lime-500 text-brand-900' : 'border-slate-300 bg-white'
                                }`}
                              >
                                {checked && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
                              </span>
                              <span className="text-[13px] font-medium leading-snug text-brand-900">{item.label}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>

                    <div
                      className={`mt-5 flex items-center gap-3 rounded-2xl px-4 py-3.5 text-[12.5px] font-semibold ${
                        allEligible ? 'bg-lime text-brand-900' : 'bg-brand-25 text-brand-400'
                      }`}
                    >
                      {allEligible ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 shrink-0" />
                          Great news — you meet all indicative criteria. Submit the form to get a personalised offer.
                        </>
                      ) : (
                        <>
                          <Clock className="h-5 w-5 shrink-0" />
                          {checks.length} of {LOAN_ELIGIBILITY.length} criteria checked — tick the rest to see your status.
                        </>
                      )}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.08}>
                  <div id="apply" className="scroll-mt-32 rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7">
                    {appRef ? (
                      <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime text-brand-900">
                          <CheckCircle2 className="h-8 w-8" />
                        </span>
                        <h2 className="mt-4 font-display text-[38px] font-bold leading-none text-brand-900">
                          Application received!
                        </h2>
                        <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-slate-500">
                          Your reference is <span className="font-bold text-brand-900">{appRef}</span>. A Mynt Capital advisor
                          will call <span className="font-semibold text-brand-900">{form.phone}</span> within 10 minutes with
                          your personalised {product.title.toLowerCase()} offer for {formatLakh(form.amount)}.
                        </p>
                        <div className="mt-5 flex flex-wrap justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setAppRef('');
                              setForm({
                                name: '',
                                phone: '',
                                city: 'Mumbai',
                                income: '',
                                employment: 'Salaried',
                                amount: product.amount.default,
                                consent: false,
                              });
                            }}
                            className="btn-ghost !px-6"
                          >
                            Submit another application
                          </button>
                          <a href="#emi" className="btn-primary !px-6">
                            <Calculator className="h-4 w-4" /> Back to calculator
                          </a>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={submitApplication} noValidate>
                        <span className="eyebrow">Instant application</span>
                        <h2 className="mt-3 font-display text-[34px] font-bold leading-none text-brand-900">
                          Apply for a {product.title.toLowerCase()}
                        </h2>
                        <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                          No documents needed right now. In-principle approval in 60 seconds, paperless.
                        </p>

                        <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                          <div>
                            <label htmlFor="loan-name" className={LABEL_CLASS}>
                              Full name
                            </label>
                            <input
                              id="loan-name"
                              type="text"
                              value={form.name}
                              onChange={(e) => setField('name', e.target.value)}
                              placeholder="e.g. Rohan Mehta"
                              className={INPUT_CLASS}
                            />
                            {errors.name && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.name}</p>}
                          </div>
                          <div>
                            <label htmlFor="loan-phone" className={LABEL_CLASS}>
                              Mobile number
                            </label>
                            <input
                              id="loan-phone"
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
                            <label htmlFor="loan-city" className={LABEL_CLASS}>
                              City
                            </label>
                            <select id="loan-city" value={form.city} onChange={(e) => setField('city', e.target.value)} className={INPUT_CLASS}>
                              {NEW_CITIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label htmlFor="loan-employment" className={LABEL_CLASS}>
                              Employment type
                            </label>
                            <select
                              id="loan-employment"
                              value={form.employment}
                              onChange={(e) => setField('employment', e.target.value)}
                              className={INPUT_CLASS}
                            >
                              {['Salaried', 'Self-employed professional', 'Self-employed business', 'Other'].map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label htmlFor="loan-income" className={LABEL_CLASS}>
                              Monthly income (₹)
                            </label>
                            <input
                              id="loan-income"
                              type="text"
                              inputMode="numeric"
                              value={form.income}
                              onChange={(e) => setField('income', e.target.value.replace(/[^\d]/g, ''))}
                              placeholder="e.g. 65000"
                              className={INPUT_CLASS}
                            />
                            {errors.income && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.income}</p>}
                          </div>
                          <div>
                            <label htmlFor="loan-amount" className={LABEL_CLASS}>
                              Loan amount needed
                            </label>
                            <select
                              id="loan-amount"
                              value={form.amount}
                              onChange={(e) => setField('amount', Number(e.target.value))}
                              className={INPUT_CLASS}
                            >
                              {Array.from({ length: 7 }, (_, i) => product.amount.min + i * 0.5)
                                .filter((value) => value <= product.amount.max)
                                .map((value) => (
                                  <option key={value} value={value}>
                                    {formatLakh(value)}
                                  </option>
                                ))}
                              {product.amount.max > product.amount.min + 3 && (
                                <option value={product.amount.max}>{formatLakh(product.amount.max)}</option>
                              )}
                            </select>
                          </div>
                        </div>

                        <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[12px] leading-relaxed text-slate-500">
                          <input
                            type="checkbox"
                            checked={form.consent}
                            onChange={(e) => setField('consent', e.target.checked)}
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand-300"
                          />
                          <span>
                            I authorise Mynt Capital and its lending partners to contact me and check my credit bureau
                            report for this application.
                          </span>
                        </label>
                        {errors.consent && <p className="mt-1 text-[11.5px] font-medium text-red-500">{errors.consent}</p>}

                        <button type="submit" className="btn-primary mt-5 w-full !py-3.5">
                          Check my eligibility &amp; apply
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <p className="mt-2.5 text-center text-[11px] text-slate-400">
                          Checking eligibility does not affect your credit score.
                        </p>
                      </form>
                    )}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
