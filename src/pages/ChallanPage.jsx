import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Car,
  CheckCircle2,
  CreditCard,
  Download,
  FileText,
  Landmark,
  Loader2,
  MapPin,
  Receipt,
  Search,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { useApp } from '../context/AppContext';
import {
  CHALLAN_DEMOS,
  CHALLAN_OFFENCES,
  INDIAN_STATES,
  formatINR,
} from '../data/siteData';

const INPUT_CLASS =
  'h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[14px] font-semibold text-brand-900 outline-none transition placeholder:font-medium placeholder:text-slate-400 focus:border-brand-300 focus:ring-2 focus:ring-brand-100';
const LABEL_CLASS = 'mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400';

const DEMO_DATA = {
  'KL 07 CX 2026': [
    { date: '12 Nov 2026', offence: 'Over-speeding', section: 'MV Act 183', location: 'Marine Drive, Kochi', amount: 2000, status: 'pending' },
    { date: '03 Oct 2026', offence: 'Parking in a no-parking zone', section: 'MV Act 177', location: 'MG Road, Kochi', amount: 500, status: 'pending' },
    { date: '21 Jun 2026', offence: 'Driving without a seat belt', section: 'MV Act 194B', location: 'NH-66 toll plaza, Kochi', amount: 1000, status: 'paid' },
  ],
  'DL 01 AB 1234': [
    { date: '28 Nov 2026', offence: 'Jumping a red light', section: 'MV Act 119/177', location: 'Connaught Place, New Delhi', amount: 1500, status: 'pending' },
    { date: '15 Aug 2026', offence: 'Wrong-side driving', section: 'MV Act 184', location: 'Ring Road, New Delhi', amount: 2000, status: 'paid' },
  ],
  'MH 02 XY 8899': [],
};

function hashString(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function buildChallans(reg, state) {
  const clean = reg.toUpperCase().replace(/\s+/g, ' ').trim();
  if (DEMO_DATA[clean]) {
    return DEMO_DATA[clean].map((item, index) => ({
      ...item,
      id: `CY-${state.slice(0, 2).toUpperCase()}-${String(2026 - index)}${String(1000 + index * 137)}`,
    }));
  }

  if (/\bXY\s?8899\b/.test(clean)) return [];

  const hash = hashString(`${clean}|${state}`);
  const pendingCount = hash % 3;
  const list = [];
  for (let i = 0; i < pendingCount; i += 1) {
    const offence = CHALLAN_OFFENCES[(hash + i * 3) % CHALLAN_OFFENCES.length];
    const month = MONTHS[(hash + i * 2) % 12];
    const day = 3 + ((hash + i * 7) % 25);
    list.push({
      id: `CY-${state.slice(0, 2).toUpperCase()}-${String(2026)}${String(1000 + ((hash + i * 173) % 8999))}`,
      date: `${String(day).padStart(2, '0')} ${month} 2026`,
      offence: offence.offence,
      section: offence.section,
      location: offence.location,
      amount: offence.amount,
      status: 'pending',
    });
  }
  if (hash % 4 === 1) {
    const offence = CHALLAN_OFFENCES[(hash + 5) % CHALLAN_OFFENCES.length];
    list.push({
      id: `CY-${state.slice(0, 2).toUpperCase()}-2025${String(1000 + (hash % 8999))}`,
      date: `18 ${MONTHS[hash % 12]} 2025`,
      offence: offence.offence,
      section: offence.section,
      location: offence.location,
      amount: offence.amount,
      status: 'paid',
    });
  }
  return list;
}

function formatNow() {
  const date = new Date();
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${String(date.getDate()).padStart(2, '0')} ${MONTHS[date.getMonth()]} ${date.getFullYear()}, ${h12}:${minutes} ${suffix}`;
}

export default function ChallanPage() {
  const { notify, addOrder } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const stateParam = searchParams.get('state') || '';
  const initialUrlState = INDIAN_STATES.includes(stateParam) ? stateParam : '';
  const [reg, setReg] = useState('');
  const [state, setState] = useState(initialUrlState);
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState('idle'); // idle | loading | result
  const [result, setResult] = useState(null);
  const [payingId, setPayingId] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const lookupTimer = useRef(null);
  const payTimer = useRef(null);

  useEffect(
    () => () => {
      if (lookupTimer.current) clearTimeout(lookupTimer.current);
      if (payTimer.current) clearTimeout(payTimer.current);
    },
    [],
  );

  // Sync ?state= deep links from the Challan mega-menu
  useEffect(() => {
    const nextState = searchParams.get('state') || '';
    if (INDIAN_STATES.includes(nextState)) {
      setState(nextState);
      setErrors((prev) => ({ ...prev, state: '' }));
    }
  }, [searchParams]);

  const updateStateParam = (nextState) => {
    setState(nextState);
    setErrors((prev) => ({ ...prev, state: '' }));
    const next = new URLSearchParams(searchParams);
    if (nextState) next.set('state', nextState);
    else next.delete('state');
    setSearchParams(next, { replace: true });
  };

  const pendingChallans = useMemo(() => (result ? result.challans.filter((c) => c.status === 'pending') : []), [result]);
  const paidChallans = useMemo(() => (result ? result.challans.filter((c) => c.status === 'paid') : []), [result]);
  const pendingTotal = pendingChallans.reduce((sum, c) => sum + c.amount, 0);

  const pickDemo = (demo) => {
    setReg(demo.reg);
    updateStateParam(demo.state);
    setErrors({});
  };

  const handleCheck = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const clean = reg.toUpperCase().replace(/\s+/g, ' ').trim();
    if (clean.replace(/[^A-Z0-9]/g, '').length < 6) {
      nextErrors.reg = 'Enter a valid vehicle registration number, e.g. KL 07 CX 2026.';
    }
    if (!state) nextErrors.state = 'Please select the state or UT where the vehicle is registered.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (lookupTimer.current) clearTimeout(lookupTimer.current);
    if (payTimer.current) clearTimeout(payTimer.current);
    setPhase('loading');
    setReceipt(null);
    setPayingId(null);
    setResult(null);

    lookupTimer.current = setTimeout(() => {
      const challans = buildChallans(clean, state);
      setResult({ reg: clean, state, challans });
      setPhase('result');
    }, 700);
  };

  const payChallan = (challan) => {
    if (payingId) return;
    setPayingId(challan.id);
    if (payTimer.current) clearTimeout(payTimer.current);
    payTimer.current = setTimeout(() => {
      const txnId = `TXN${Date.now().toString().slice(-10)}`;
      const paidAt = formatNow();
      setResult((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          challans: prev.challans.map((c) => (c.id === challan.id ? { ...c, status: 'paid', txnId, paidAt } : c)),
        };
      });
      setReceipt({ ...challan, status: 'paid', txnId, paidAt });
      setPayingId(null);
      addOrder?.({
        id: txnId,
        type: 'challan',
        title: `Challan paid · ${challan.offence}`,
        subtitle: `${challan.id} · ${reg.toUpperCase().replace(/\s+/g, ' ').trim()} · ${state}`,
        amount: challan.amount,
        status: 'Paid',
        date: paidAt,
      });
      notify?.(`Payment of ${formatINR(challan.amount)} successful — challan ${challan.id} is now settled.`);
    }, 850);
  };

  return (
    <>
      <PageHero
        eyebrow="Vehicle challan check & pay"
        title="Clear challans"
        highlight="in one click"
        description="Find pending traffic challans for any vehicle across all 28 states and 8 union territories. Pay securely, get an instant digital receipt and keep your car ready for the road."
        breadcrumb={[{ label: 'Vehicle challan' }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <ShieldCheck className="h-3.5 w-3.5" /> Trusted by car owners
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                ['36', 'states & UTs'],
                ['<60 s', 'to check'],
                ['100%', 'secure pay'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/10 px-2 py-3">
                  <p className="font-display text-[28px] font-bold leading-none text-lime">{value}</p>
                  <p className="mt-1 text-[10.5px] font-medium text-white/75">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-white/70">
              Verified against the Mynt demo challan database. No registration or RTO login needed.
            </p>
          </div>
        }
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12.5px] font-bold text-brand-900">
          <Receipt className="h-4 w-4" />
          Pending challans? Pay before your next trip
        </span>
      </PageHero>

      <section className="bg-[#F7F7FF] py-10 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Form card */}
            <Reveal>
              <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                    <Search className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-[32px] font-bold leading-none text-brand-900">Check vehicle challans</h2>
                    <p className="mt-1 text-[12.5px] font-medium text-slate-500">
                      Enter your registration number and state — takes under a minute.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleCheck} noValidate className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                    <div>
                      <label htmlFor="challan-reg" className={LABEL_CLASS}>
                        Vehicle registration number
                      </label>
                      <div className="relative">
                        <Car className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
                        <input
                          id="challan-reg"
                          type="text"
                          value={reg}
                          onChange={(e) => {
                            setReg(e.target.value.toUpperCase());
                            setErrors((prev) => ({ ...prev, reg: '' }));
                          }}
                          placeholder="e.g. KL 07 CX 2026"
                          autoComplete="off"
                          spellCheck="false"
                          className={`${INPUT_CLASS} !pl-10 tracking-[0.06em]`}
                        />
                      </div>
                      {errors.reg && <p className="mt-1.5 text-[11.5px] font-medium text-red-500">{errors.reg}</p>}
                    </div>
                    <div>
                      <label htmlFor="challan-state" className={LABEL_CLASS}>
                        State / UT
                      </label>
                      <div className="relative">
                        <Landmark className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
                        <select
                          id="challan-state"
                          value={state}
                          onChange={(e) => updateStateParam(e.target.value)}
                          className={`${INPUT_CLASS} !pl-10`}
                        >
                          <option value="">Select state / UT</option>
                          {INDIAN_STATES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.state && <p className="mt-1.5 text-[11.5px] font-medium text-red-500">{errors.state}</p>}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Try a demo</span>
                    {CHALLAN_DEMOS.map((demo) => (
                      <button
                        key={demo.reg}
                        type="button"
                        onClick={() => pickDemo(demo)}
                        className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition ${
                          reg === demo.reg
                            ? 'border-brand-300 bg-brand-300 text-white'
                            : 'border-slate-200 bg-white text-brand-900 hover:border-brand-300 hover:text-brand-400'
                        }`}
                      >
                        {demo.reg}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={phase === 'loading'}
                    className="btn-primary mt-5 w-full !py-3.5 disabled:cursor-wait disabled:opacity-80"
                  >
                    {phase === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Checking all states…
                      </>
                    ) : (
                      <>
                        Check pending challans
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <p className="mt-2.5 text-center text-[11px] text-slate-400">
                    Demo lookup — challans update instantly across all 28 states &amp; 8 UTs.
                  </p>
                </form>
              </div>
            </Reveal>

            {/* Info / how it works */}
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col gap-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    [Search, 'Enter vehicle number', 'Pick your state or UT from all 36 jurisdictions.'],
                    [FileText, 'Review challans', 'See offence, section, date, location and amount.'],
                    [CreditCard, 'Pay & get receipt', 'One-click payment with an instant digital receipt.'],
                  ].map(([Icon, title, text], index) => (
                    <div key={title} className="rounded-3xl border border-brand-100 bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-25 text-brand-400">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <span className="font-display text-[22px] font-bold text-brand-100">0{index + 1}</span>
                      </div>
                      <p className="mt-3 text-[13.5px] font-bold text-brand-900">{title}</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">{text}</p>
                    </div>
                  ))}
                </div>

                <div className="relative flex-1 overflow-hidden rounded-3xl bg-brand-900 p-6 text-white">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />
                  <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full bg-lime/15 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-lime ring-1 ring-inset ring-lime/30">
                      <BadgeCheck className="h-3.5 w-3.5" /> Good to know
                    </span>
                    <h3 className="mt-3 font-display text-[32px] font-bold leading-[0.95]">
                      Untouched challans can block your insurance claim and RC transfer.
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/75">
                      {[
                        'Challans are updated on the Parivahan / state e-challan network within 24 hours.',
                        'Paying within 30 days can qualify you for a discounted settlement in some states.',
                        'Keep the digital receipt handy during traffic stops and RC transfer appointments.',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Results */}
          {phase === 'loading' && (
            <div className="mt-6 flex items-center justify-center gap-3 rounded-3xl border border-brand-100 bg-white px-6 py-12 text-[13px] font-semibold text-brand-400 shadow-card">
              <Loader2 className="h-5 w-5 animate-spin" />
              Scanning challan records for {reg || 'your vehicle'} across {state || 'India'}…
            </div>
          )}

          {phase === 'result' && result && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="eyebrow">Challan report</span>
                  <h2 className="section-title mt-3 !text-[36px] sm:!text-[42px]">
                    {result.reg} · <span className="text-brand-300">{result.state}</span>
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] font-semibold text-slate-600 shadow-sm ring-1 ring-brand-100">
                    <CalendarDays className="h-3.5 w-3.5 text-brand-400" /> Checked just now
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-bold shadow-sm ${
                      pendingChallans.length > 0 ? 'bg-red-50 text-red-600 ring-1 ring-red-200' : 'bg-lime text-brand-900'
                    }`}
                  >
                    {pendingChallans.length > 0 ? (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5" /> {pendingChallans.length} pending
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> All clear
                      </>
                    )}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Total challans</p>
                  <p className="mt-2 font-display text-[44px] font-bold leading-none text-brand-900">{result.challans.length}</p>
                  <p className="mt-1.5 text-[12px] font-medium text-slate-500">on record for this vehicle</p>
                </div>
                <div className={`rounded-3xl border p-5 shadow-sm ${pendingChallans.length ? 'border-red-200 bg-red-50' : 'border-lime-500/40 bg-[#F3FCE4]'}`}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Pending amount</p>
                  <p className="mt-2 font-display text-[44px] font-bold leading-none text-brand-900">{formatINR(pendingTotal)}</p>
                  <p className="mt-1.5 text-[12px] font-medium text-slate-600">
                    {pendingChallans.length ? `${pendingChallans.length} challan${pendingChallans.length > 1 ? 's' : ''} to settle` : 'Nothing left to pay'}
                  </p>
                </div>
                <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Paid challans</p>
                  <p className="mt-2 font-display text-[44px] font-bold leading-none text-brand-900">{paidChallans.length}</p>
                  <p className="mt-1.5 text-[12px] font-medium text-slate-500">settled earlier</p>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-4">
                  {result.challans.length === 0 ? (
                    <div className="rounded-3xl border border-lime-500/40 bg-[#F3FCE4] p-8 text-center">
                      <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-lime text-brand-900">
                        <CheckCircle2 className="h-7 w-7" />
                      </span>
                      <h3 className="mt-4 font-display text-[32px] font-bold leading-none text-brand-900">No challans found!</h3>
                      <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-slate-600">
                        {result.reg} has no pending or past challans in the demo records for {result.state}. Drive safe and keep
                        your documents handy.
                      </p>
                    </div>
                  ) : (
                    result.challans.map((challan) => {
                      const isPending = challan.status === 'pending';
                      const isPaying = payingId === challan.id;
                      return (
                        <div
                          key={challan.id}
                          className={`rounded-3xl border bg-white p-5 shadow-sm transition ${
                            isPending ? 'border-brand-100' : 'border-slate-100'
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <span
                                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                                  isPending ? 'bg-red-50 text-red-500' : 'bg-[#F3FCE4] text-lime-600'
                                }`}
                              >
                                {isPending ? <AlertTriangle className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
                              </span>
                              <div>
                                <h3 className="text-[15.5px] font-bold leading-snug text-brand-900">{challan.offence}</h3>
                                <p className="mt-0.5 text-[11.5px] font-medium text-slate-500">
                                  {challan.section} · Challan {challan.id}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`rounded-full px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wide ${
                                isPending ? 'bg-red-50 text-red-600 ring-1 ring-red-200' : 'bg-[#F3FCE4] text-lime-600 ring-1 ring-lime-500/40'
                              }`}
                            >
                              {isPending ? 'Pending' : 'Paid'}
                            </span>
                          </div>

                          <div className="mt-4 grid gap-2 border-t border-dashed border-slate-200 pt-4 text-[12px] sm:grid-cols-3">
                            <span className="inline-flex items-center gap-1.5 text-slate-500">
                              <CalendarDays className="h-3.5 w-3.5 text-brand-300" /> {challan.date}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-slate-500">
                              <MapPin className="h-3.5 w-3.5 text-brand-300" /> {challan.location}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-slate-500">
                              <Landmark className="h-3.5 w-3.5 text-brand-300" /> {result.state}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <p className="font-display text-[34px] font-bold leading-none text-brand-900">{formatINR(challan.amount)}</p>
                            {isPending ? (
                              <button
                                type="button"
                                onClick={() => payChallan(challan)}
                                disabled={Boolean(payingId)}
                                className="btn-primary !px-6 !py-2.5 disabled:cursor-wait disabled:opacity-70"
                              >
                                {isPaying ? (
                                  <>
                                    <Loader2 className="h-4 w-4 animate-spin" /> Processing…
                                  </>
                                ) : (
                                  <>
                                    <CreditCard className="h-4 w-4" /> Pay now
                                  </>
                                )}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setReceipt({
                                    ...challan,
                                    txnId: challan.txnId || `TXN${hashString(challan.id) % 10000000000}`,
                                    paidAt: challan.paidAt || formatNow(),
                                  })
                                }
                                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[12.5px] font-semibold text-brand-400 transition hover:border-brand-300 hover:bg-brand-25"
                              >
                                <Download className="h-4 w-4" /> View receipt
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Receipt / side panel */}
                <div className="space-y-4">
                  {receipt ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="overflow-hidden rounded-3xl border border-lime-500/40 bg-white shadow-card"
                    >
                      <div className="flex items-center justify-between bg-brand-900 px-5 py-4 text-white">
                        <div>
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-lime">Payment receipt</p>
                          <p className="mt-0.5 font-display text-[24px] font-bold leading-none">Mynt Challan Pay</p>
                        </div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lime text-brand-900">
                          <CheckCircle2 className="h-5 w-5" />
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="text-center font-display text-[46px] font-bold leading-none text-brand-900">
                          {formatINR(receipt.amount)}
                        </p>
                        <p className="mt-1.5 text-center text-[12px] font-semibold text-lime-600">Payment successful</p>

                        <dl className="mt-4 space-y-2 border-t border-dashed border-slate-200 pt-4 text-[12px]">
                          {[
                            ['Challan number', receipt.id],
                            ['Transaction ID', receipt.txnId],
                            ['Vehicle', result.reg],
                            ['State', result.state],
                            ['Offence', receipt.offence],
                            ['Paid on', receipt.paidAt],
                          ].map(([label, value]) => (
                            <div key={label} className="flex items-start justify-between gap-3">
                              <dt className="font-medium text-slate-500">{label}</dt>
                              <dd className="text-right font-bold text-brand-900">{value}</dd>
                            </div>
                          ))}
                        </dl>

                        <div className="mt-4 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => notify?.(`Receipt ${receipt.txnId} downloaded and emailed to your registered address.`)}
                            className="btn-primary !px-4 !py-2.5 !text-[12px]"
                          >
                            <Download className="h-4 w-4" /> Download
                          </button>
                          <button
                            type="button"
                            onClick={() => setReceipt(null)}
                            className="btn-ghost !px-4 !py-2.5 !text-[12px]"
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm">
                      <span className="eyebrow">Your receipt</span>
                      <h3 className="mt-3 font-display text-[28px] font-bold leading-none text-brand-900">
                        Pay a challan to see your receipt here
                      </h3>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">
                        Receipts include the challan number, transaction ID, offence and payment time — accepted for RC
                        transfer, insurance claims and traffic stops.
                      </p>
                      <ul className="mt-4 space-y-2.5 text-[12px] font-medium text-brand-900">
                        {['Instant digital receipt', 'Zero convenience fee in this demo', 'SMS & email confirmation'].map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-lime-600" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="rounded-3xl bg-brand-25 p-5">
                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">
                      <ShieldCheck className="h-4 w-4" /> Need help with a challan?
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">
                      If a challan looks wrong, you can contest it at the jurisdictional court or traffic police office. Our
                      support team can guide you through the documents.
                    </p>
                    <a href="tel:18002671111" className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-400 hover:text-brand-300">
                      Call 1800-267-1111 <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
