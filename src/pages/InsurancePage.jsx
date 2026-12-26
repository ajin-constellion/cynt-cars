import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Car,
  Check,
  CheckCircle2,
  Cog,
  Download,
  FileText,
  Loader2,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { useApp } from '../context/AppContext';
import {
  INSURANCE_ADDONS,
  INSURANCE_DEMOS,
  INSURANCE_PLANS,
  formatINR,
} from '../data/siteData';

const ADDON_ICONS = { 'zero-dep': ShieldCheck, rsa: Wrench, engine: Cog };
const GST_RATE = 0.18;

const INPUT_CLASS =
  'h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[14px] font-semibold text-brand-900 outline-none transition placeholder:font-medium placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100';

function validTillDate() {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 1);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function InsurancePage() {
  const [searchParams] = useSearchParams();
  const { notify, addOrder } = useApp();

  const renew = searchParams.get('renew') === '1';
  const initialPlan = searchParams.get('tab') === 'third-party' ? 'third-party' : 'comprehensive';

  const [reg, setReg] = useState('');
  const [error, setError] = useState('');
  const [phase, setPhase] = useState('idle'); // idle | loading | quoted
  const [quotedReg, setQuotedReg] = useState('');
  const [planId, setPlanId] = useState(initialPlan);
  const [addons, setAddons] = useState([]);
  const [purchase, setPurchase] = useState(null);

  const timerRef = useRef(null);
  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  // Apply ?tab=third-party when arriving on the page or when the query changes
  useEffect(() => {
    if (searchParams.get('tab') === 'third-party') {
      setPlanId('third-party');
      setAddons([]);
    } else if (searchParams.get('tab') !== 'third-party' && initialPlan === 'comprehensive' && !purchase) {
      // keep user's current choice unless explicitly overridden
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const selectedPlan = INSURANCE_PLANS.find((plan) => plan.id === planId) || INSURANCE_PLANS[0];
  const selectedAddons = useMemo(() => INSURANCE_ADDONS.filter((a) => addons.includes(a.id)), [addons]);

  const pricing = useMemo(() => {
    const base = selectedPlan.base;
    const addonTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
    const subtotal = base + addonTotal;
    const gst = Math.round(subtotal * GST_RATE);
    const total = subtotal + gst;
    return { base, addonTotal, subTotal: subtotal, gst, total, monthly: Math.round(total / 12) };
  }, [selectedPlan, selectedAddons]);

  const pickDemo = (value) => {
    setReg(value);
    setError('');
  };

  const handleCheck = (e) => {
    e.preventDefault();
    const clean = reg.toUpperCase().replace(/\s+/g, ' ').trim();
    if (clean.replace(/[^A-Z0-9]/g, '').length < 6) {
      setError('Enter a valid vehicle registration number, e.g. MH 02 AB 1234.');
      return;
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase('loading');
    setPurchase(null);
    setError('');
    setQuotedReg(clean);
    timerRef.current = setTimeout(() => {
      setPhase('quoted');
    }, 600);
  };

  const toggleAddon = (id) => {
    if (selectedPlan.id === 'third-party') return;
    setAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const selectPlan = (id) => {
    setPlanId(id);
    if (id === 'third-party') setAddons([]);
  };

  const handleBuy = () => {
    const policyNo = `MYNT-INS-2026-${Math.floor(10000 + Math.random() * 89999)}`;
    const validTill = validTillDate();
    setPurchase({
      policyNo,
      reg: quotedReg,
      plan: selectedPlan,
      addons: selectedAddons,
      pricing,
      validTill,
    });
    addOrder?.({
      id: policyNo,
      type: 'insurance',
      title: `${selectedPlan.name} car insurance · ${quotedReg}`,
      subtitle: `${policyNo} · valid till ${validTill}${
        selectedAddons.length ? ` · ${selectedAddons.map((a) => a.label).join(', ')}` : ''
      }`,
      amount: pricing.total,
      status: 'Active',
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    });
    notify?.(`Policy ${policyNo} issued for ${quotedReg} — ${selectedPlan.name} cover at ${formatINR(pricing.total)}.`);
  };

  const resetAll = () => {
    setPurchase(null);
    setPhase('idle');
    setReg('');
    setQuotedReg('');
    setAddons([]);
    setPlanId(initialPlan);
    setError('');
  };

  return (
    <>
      <PageHero
        eyebrow={renew ? 'Mynt Insure · Renewal offer' : 'Mynt Insure'}
        title="Car insurance"
        highlight="without the fine print"
        description={
          renew
            ? 'Renew your car insurance with up to 15% off, zero inspection and instant policy issuance. Compare comprehensive and third-party plans, then add only the covers you need.'
            : 'Compare comprehensive and third-party quotes for your car in seconds. Add Zero Depreciation, Roadside Assistance or Engine Protect, see your policy summary instantly and buy online.'
        }
        breadcrumb={[{ label: 'Car insurance' }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <BadgeCheck className="h-3.5 w-3.5" /> Why Mynt Insure
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ['15%', 'renewal savings'],
                ['2 min', 'instant policy'],
                ['24×7', 'claim support'],
                ['0', 'paperwork'],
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
          <Sparkles className="h-4 w-4" />
          {renew ? 'Renewal offer: up to 15% off + zero inspection' : 'Instant quotes · No inspection for renewal'}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white ring-1 ring-inset ring-white/20">
          <ShieldCheck className="h-4 w-4 text-lime" />
          Cashless repairs at 4,000+ garages
        </span>
      </PageHero>

      {/* Registration form */}
      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <Reveal>
            <div className="grid gap-6 rounded-3xl border border-brand-100 bg-[#F7F7FF] p-5 sm:p-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-400 shadow-sm">
                    <Car className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-[32px] font-bold leading-none text-brand-900">
                      Get instant car insurance quotes
                    </h2>
                    <p className="mt-1 text-[12.5px] font-medium text-slate-500">
                      Enter your registration number and we’ll fetch your car details automatically.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleCheck} noValidate className="mt-5">
                  <label htmlFor="ins-reg" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                    Vehicle registration number
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
                      <input
                        id="ins-reg"
                        type="text"
                        value={reg}
                        onChange={(e) => {
                          setReg(e.target.value.toUpperCase());
                          setError('');
                        }}
                        placeholder="e.g. MH 02 AB 1234"
                        autoComplete="off"
                        spellCheck="false"
                        className={`${INPUT_CLASS} !pl-10 tracking-[0.06em]`}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={phase === 'loading'}
                      className="btn-primary shrink-0 !px-7 !py-3.5 disabled:cursor-wait disabled:opacity-80"
                    >
                      {phase === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Fetching quotes…
                        </>
                      ) : (
                        <>
                          Get quotes <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                  {error && <p className="mt-1.5 text-[11.5px] font-medium text-red-500">{error}</p>}

                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Try a demo</span>
                    {INSURANCE_DEMOS.map((demo) => (
                      <button
                        key={demo}
                        type="button"
                        onClick={() => pickDemo(demo)}
                        className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition ${
                          reg === demo
                            ? 'border-brand-300 bg-brand-300 text-white'
                            : 'border-slate-200 bg-white text-brand-900 hover:border-brand-300 hover:text-brand-400'
                        }`}
                      >
                        {demo}
                      </button>
                    ))}
                  </div>
                </form>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">
                  <FileText className="h-4 w-4" /> What you’ll get
                </p>
                <ul className="mt-4 space-y-3">
                  {[
                    'Two instant quotes — Comprehensive and Third-Party only',
                    'Add-ons you can switch on or off with live pricing',
                    'A clear policy summary before you pay — no hidden charges',
                    'Instant policy PDF, valid across India',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[12.5px] font-medium text-brand-900">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-brand-900">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quotes */}
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'quoted' ? (
          <motion.section
            key="quotes"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white pb-14"
          >
            <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
              {purchase ? (
                /* Policy issued state */
                <div className="mx-auto max-w-2xl rounded-3xl border border-lime-500/40 bg-white p-6 text-center shadow-card sm:p-8">
                  <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime text-brand-900">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-lime-600">Policy issued successfully</p>
                  <h2 className="mt-2 font-display text-[40px] font-bold leading-none text-brand-900">
                    You’re covered, {purchase.reg}!
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-slate-500">
                    Your {purchase.plan.name} policy is active from today and valid till{' '}
                    <span className="font-bold text-brand-900">{purchase.validTill}</span>. The policy PDF has been sent to your
                    mobile and email.
                  </p>

                  <div className="mt-5 rounded-3xl bg-brand-900 p-5 text-left text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-lime">Policy number</p>
                        <p className="mt-1 font-display text-[26px] font-bold leading-none">{purchase.policyNo}</p>
                      </div>
                      <span className="rounded-full bg-lime px-3 py-1.5 text-[11px] font-bold text-brand-900">
                        {purchase.plan.name}
                      </span>
                    </div>
                    <dl className="mt-4 grid gap-2 border-t border-white/10 pt-4 text-[12.5px] sm:grid-cols-2">
                      {[
                        ['Vehicle', purchase.reg],
                        ['IDV', purchase.plan.idv ? formatINR(purchase.plan.idv) : 'Not applicable'],
                        ['Add-ons', purchase.addons.length ? purchase.addons.map((a) => a.label).join(', ') : 'None'],
                        ['Premium paid', formatINR(purchase.pricing.total)],
                        ['Valid till', purchase.validTill],
                        ['Insurer', 'Mynt Insure partner network'],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-start justify-between gap-3">
                          <dt className="text-white/60">{label}</dt>
                          <dd className="text-right font-semibold text-white">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => notify?.(`Policy ${purchase.policyNo} downloaded. Check your downloads folder.`)}
                      className="btn-primary !px-6"
                    >
                      <Download className="h-4 w-4" /> Download policy PDF
                    </button>
                    <button type="button" onClick={resetAll} className="btn-ghost !px-6">
                      <RotateCcw className="h-4 w-4" /> Get another quote
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="eyebrow">2 quotes found</span>
                      <h2 className="section-title mt-3 !text-[36px] sm:!text-[44px]">
                        Quotes for <span className="text-brand-300">{quotedReg}</span>
                      </h2>
                      <p className="mt-2 text-[13px] font-medium text-slate-500">
                        Honda City–segment · Petrol · 2020 registration · 1-year policy · No-claim bonus 20% applied
                      </p>
                    </div>
                    <button type="button" onClick={resetAll} className="btn-ghost !px-5 !py-2.5">
                      <RotateCcw className="h-4 w-4" /> Change vehicle
                    </button>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    {/* Plans + add-ons */}
                    <div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {INSURANCE_PLANS.map((plan) => {
                          const active = plan.id === selectedPlan.id;
                          return (
                            <motion.button
                              key={plan.id}
                              type="button"
                              onClick={() => selectPlan(plan.id)}
                              whileHover={{ y: -4 }}
                              aria-pressed={active}
                              className={`relative flex h-full flex-col rounded-3xl border p-5 text-left transition ${
                                active
                                  ? 'border-brand-300 bg-brand-300 text-white shadow-card-hover'
                                  : 'border-brand-100 bg-white text-brand-900 shadow-card hover:border-brand-300'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide ${
                                      active ? 'bg-lime text-brand-900' : 'bg-brand-25 text-brand-400'
                                    }`}
                                  >
                                    {plan.badge}
                                  </span>
                                  <h3 className="mt-2.5 font-display text-[32px] font-bold leading-none">{plan.name}</h3>
                                </div>
                                <span
                                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                                    active ? 'border-lime bg-lime text-brand-900' : 'border-slate-300 bg-white'
                                  }`}
                                  aria-hidden="true"
                                >
                                  {active && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
                                </span>
                              </div>
                              <p className={`mt-2 text-[12px] leading-relaxed ${active ? 'text-white/75' : 'text-slate-500'}`}>
                                {plan.tagline}
                              </p>

                              <p className="mt-4 flex items-baseline gap-1.5">
                                <span className="font-display text-[44px] font-bold leading-none">{formatINR(plan.base)}</span>
                                <span className={`text-[11.5px] font-medium ${active ? 'text-white/70' : 'text-slate-400'}`}>
                                  / year + GST
                                </span>
                              </p>
                              <p className={`mt-1 text-[11.5px] font-semibold ${active ? 'text-lime' : 'text-lime-600'}`}>
                                {plan.idv ? `IDV ${formatINR(plan.idv)}` : 'No IDV — liability cover only'}
                              </p>

                              <ul className={`mt-4 flex-1 space-y-2 border-t border-dashed pt-3.5 text-[12px] font-medium ${active ? 'border-white/20 text-white/85' : 'border-slate-200 text-slate-600'}`}>
                                {plan.covers.map((cover) => (
                                  <li key={cover} className="flex items-start gap-2">
                                    <Check
                                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${active ? 'text-lime' : 'text-lime-600'}`}
                                      strokeWidth={3}
                                    />
                                    {cover}
                                  </li>
                                ))}
                              </ul>
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Add-ons */}
                      <div id="addons" className="mt-6 scroll-mt-32 rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="eyebrow">Add-ons</span>
                            <h3 className="mt-2.5 font-display text-[30px] font-bold leading-none text-brand-900">
                              Protect yourself from surprises
                            </h3>
                          </div>
                          <span className="text-[11.5px] font-semibold text-slate-500">
                            {selectedPlan.id === 'third-party'
                              ? 'Available with Comprehensive'
                              : `${selectedAddons.length} of ${INSURANCE_ADDONS.length} selected`}
                          </span>
                        </div>

                        <div className={`mt-4 grid gap-3 sm:grid-cols-3 ${selectedPlan.id === 'third-party' ? 'pointer-events-none opacity-50' : ''}`}>
                          {INSURANCE_ADDONS.map((addon) => {
                            const Icon = ADDON_ICONS[addon.id] ?? ShieldCheck;
                            const active = addons.includes(addon.id);
                            return (
                              <button
                                key={addon.id}
                                type="button"
                                onClick={() => toggleAddon(addon.id)}
                                aria-pressed={active}
                                className={`relative flex flex-col rounded-2xl border p-4 text-left transition ${
                                  active
                                    ? 'border-lime-500 bg-[#F3FCE4] shadow-sm'
                                    : 'border-slate-200 bg-white hover:border-brand-300'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span
                                    className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${
                                      active ? 'bg-lime text-brand-900' : 'bg-brand-25 text-brand-400'
                                    }`}
                                  >
                                    <Icon className="h-[18px] w-[18px]" />
                                  </span>
                                  <span
                                    className={`inline-flex h-5 w-5 items-center justify-center rounded-md border-2 ${
                                      active ? 'border-lime-600 bg-lime-500 text-brand-900' : 'border-slate-300 bg-white'
                                    }`}
                                    aria-hidden="true"
                                  >
                                    {active && <Check className="h-3 w-3" strokeWidth={3.5} />}
                                  </span>
                                </div>
                                <p className="mt-3 text-[13.5px] font-bold text-brand-900">
                                  {addon.label}
                                  <span className="mt-0.5 block text-[12px] font-bold text-brand-400">+{formatINR(addon.price)}/yr</span>
                                </p>
                                <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">{addon.desc}</p>
                              </button>
                            );
                          })}
                        </div>
                        {selectedPlan.id === 'third-party' && (
                          <p className="mt-3 text-[11.5px] font-medium text-amber-600">
                            Switch to Comprehensive to unlock these add-ons and own-damage cover.
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Policy summary */}
                    <div className="lg:sticky lg:top-44 lg:self-start">
                      <div className="overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-card">
                        <div className="bg-brand-900 px-5 py-4 text-white">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-lime">Instant policy summary</p>
                          <p className="mt-1 font-display text-[30px] font-bold leading-none">{selectedPlan.name} cover</p>
                          <p className="mt-1 text-[12px] text-white/65">{quotedReg} · 1 year · {validTillDate()}</p>
                        </div>
                        <div className="p-5">
                          <dl className="space-y-2.5 text-[12.5px]">
                            <div className="flex items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-2.5">
                              <dt className="text-slate-500">Base premium</dt>
                              <dd className="font-bold text-brand-900">{formatINR(pricing.base)}</dd>
                            </div>
                            {selectedAddons.length === 0 ? (
                              <div className="flex items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-2.5">
                                <dt className="text-slate-500">Add-ons</dt>
                                <dd className="font-semibold text-slate-400">None</dd>
                              </div>
                            ) : (
                              selectedAddons.map((addon) => (
                                <div key={addon.id} className="flex items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-2.5">
                                  <dt className="text-slate-500">{addon.label}</dt>
                                  <dd className="font-bold text-brand-900">+{formatINR(addon.price)}</dd>
                                </div>
                              ))
                            )}
                            <div className="flex items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-2.5">
                              <dt className="text-slate-500">GST (18%)</dt>
                              <dd className="font-bold text-brand-900">{formatINR(pricing.gst)}</dd>
                            </div>
                            <div className="flex items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-2.5">
                              <dt className="text-slate-500">IDV</dt>
                              <dd className="font-bold text-brand-900">
                                {selectedPlan.idv ? formatINR(selectedPlan.idv) : 'Not applicable'}
                              </dd>
                            </div>
                          </dl>

                          <div className="mt-4 rounded-2xl bg-brand-25/70 p-4">
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Total premium</p>
                            <p className="mt-1 font-display text-[44px] font-bold leading-none text-brand-900">
                              {formatINR(pricing.total)}
                            </p>
                            <p className="mt-1 text-[11.5px] font-medium text-slate-500">
                              Just {formatINR(pricing.monthly)}/month · save 15% vs renewal
                            </p>
                          </div>

                          <button type="button" onClick={handleBuy} className="btn-primary mt-4 w-full !py-3.5">
                            Buy policy · {formatINR(pricing.total)}
                            <ArrowRight className="h-4 w-4" />
                          </button>
                          <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
                            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300" />
                            Policy issued instantly by Mynt Insure and its IRDAI-registered insurer partners. 15-day free
                            look-in period.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white pb-14"
          >
            <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  [ShieldCheck, 'Comprehensive cover', 'Own damage + third-party liability + personal accident. Best for cars under 8 years old.', '10,000+ garages in the cashless network'],
                  [FileText, 'Third-party cover', 'The legal minimum required to drive on Indian roads. Covers injury and property damage to others.', 'Instant digital policy, no inspection'],
                  [Wrench, 'Add-on protection', 'Zero Depreciation, Roadside Assistance and Engine Protect — pick only what your car needs.', 'Live pricing, switch on or off anytime'],
                ].map(([Icon, title, text, foot]) => (
                  <div
                    key={title}
                    id={title === 'Add-on protection' ? 'addons' : undefined}
                    className="scroll-mt-32 rounded-3xl border border-brand-100 bg-[#F7F7FF] p-5"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-400 shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-[28px] font-bold leading-none text-brand-900">{title}</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">{text}</p>
                    <p className="mt-3 flex items-center gap-1.5 text-[11.5px] font-semibold text-brand-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {foot}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 overflow-hidden rounded-3xl border border-brand-100">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F7F7FF] px-5 py-4 sm:px-7">
                  <h3 className="font-display text-[30px] font-bold leading-none text-brand-900">Comprehensive vs Third-Party</h3>
                  <span className="text-[12px] font-medium text-slate-500">What’s covered at a glance</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-[12.5px]">
                    <thead>
                      <tr className="border-b border-brand-100 bg-white text-[10.5px] uppercase tracking-[0.12em] text-slate-400">
                        <th className="px-5 py-3 font-bold sm:px-7">Cover</th>
                        <th className="px-4 py-3 font-bold">Comprehensive</th>
                        <th className="px-4 py-3 font-bold">Third-Party Only</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-100/70 bg-white/70">
                      {[
                        ['Own car damage (accident, theft, fire)', true, false],
                        ['Third-party injury / death', true, true],
                        ['Third-party property damage', true, true],
                        ['Personal accident cover ₹15 lakh', true, true],
                        ['Natural calamities & floods', true, false],
                        ['Zero Depreciation & other add-ons', true, false],
                      ].map(([label, comp, tp]) => (
                        <tr key={label}>
                          <td className="px-5 py-3.5 font-semibold text-brand-900 sm:px-7">{label}</td>
                          <td className="px-4 py-3.5">
                            {comp ? (
                              <span className="inline-flex items-center gap-1.5 font-bold text-lime-600">
                                <CheckCircle2 className="h-4 w-4" /> Covered
                              </span>
                            ) : (
                              <span className="font-medium text-slate-400">—</span>
                            )}
                          </td>
                          <td className="px-4 py-3.5">
                            {tp ? (
                              <span className="inline-flex items-center gap-1.5 font-bold text-lime-600">
                                <CheckCircle2 className="h-4 w-4" /> Covered
                              </span>
                            ) : (
                              <span className="font-medium text-slate-400">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
