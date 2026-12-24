import { useEffect, useMemo, useState } from 'react';
import { BadgeIndianRupee, CalendarClock, CheckCircle2, Percent, TrendingDown } from 'lucide-react';
import Modal from './Modal';

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

export default function EmiModal({
  open,
  onClose,
  defaultAmount = 800000,
  defaultRate = 10.99,
  defaultYears = 5,
  loanTitle = '',
}) {
  const [amount, setAmount] = useState(clamp(defaultAmount, 100000, 3000000));
  const [years, setYears] = useState(5);
  const [rate, setRate] = useState(10.99);
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    if (open) {
      setAmount(clamp(Math.round(defaultAmount / 25000) * 25000, 100000, 3000000));
      setYears(clamp(Math.round(defaultYears), 1, 7));
      setRate(clamp(defaultRate, 8.5, 18));
      setEligible(false);
    }
  }, [open, defaultAmount, defaultRate, defaultYears]);

  const { emi, totalInterest, totalPayable, principalPct } = useMemo(() => {
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;
    const emiValue = (amount * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
    const total = emiValue * months;
    const interest = total - amount;
    return {
      emi: emiValue,
      totalInterest: interest,
      totalPayable: total,
      principalPct: (amount / total) * 100,
    };
  }, [amount, years, rate]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={loanTitle ? `${loanTitle} EMI` : 'EMI calculator'}
      subtitle={
        loanTitle
          ? `Pre-filled with indicative terms for a ${loanTitle.toLowerCase()}. Adjust the sliders to fit your budget.`
          : 'Move the sliders to find an EMI that fits your monthly budget.'
      }
      maxWidth="max-w-xl"
      labelledBy="emi-modal-title"
    >
      {loanTitle && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-25 px-3 py-1.5 text-[11.5px] font-semibold text-brand-400">
          <BadgeIndianRupee className="h-3.5 w-3.5" />
          {loanTitle} · rates from {defaultRate.toFixed(2)}% p.a.
        </div>
      )}

      {/* Result card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-300 via-brand-300 to-brand-500 p-5 text-white">
        <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-lime/25 blur-2xl" aria-hidden="true" />
        <div className="relative flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">Your monthly EMI</p>
            <p className="mt-1 font-display text-[52px] font-bold leading-none">
              ₹{inr.format(Math.round(emi))}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[11.5px] font-bold text-brand-900">
            <Percent className="h-3.5 w-3.5" />
            {rate.toFixed(2)}% p.a.
          </span>
        </div>

        {/* Breakdown bar */}
        <div className="relative mt-5">
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-lime transition-all duration-500"
              style={{ width: `${principalPct}%` }}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-[12px]">
            <div>
              <p className="flex items-center gap-1.5 text-white/65">
                <span className="h-2 w-2 rounded-full bg-lime" /> Principal
              </p>
              <p className="mt-0.5 font-semibold">₹{inr.format(amount)}</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-white/65">
                <span className="h-2 w-2 rounded-full bg-white/40" /> Total interest
              </p>
              <p className="mt-0.5 font-semibold">₹{inr.format(Math.round(totalInterest))}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="mt-5 space-y-5">
        <SliderRow
          icon={<BadgeIndianRupee className="h-4 w-4" />}
          label="Loan amount"
          value={`₹${inr.format(amount)}`}
          hint="₹1 L – ₹30 L"
        >
          <input
            type="range"
            min={100000}
            max={3000000}
            step={25000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            aria-label="Loan amount"
            className="h-1.5 w-full cursor-pointer accent-[#4736FE]"
          />
        </SliderRow>

        <SliderRow
          icon={<CalendarClock className="h-4 w-4" />}
          label="Loan tenure"
          value={`${years} ${years === 1 ? 'year' : 'years'} · ${years * 12} months`}
          hint="1 – 7 years"
        >
          <input
            type="range"
            min={1}
            max={7}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            aria-label="Loan tenure in years"
            className="h-1.5 w-full cursor-pointer accent-[#4736FE]"
          />
        </SliderRow>

        <SliderRow
          icon={<Percent className="h-4 w-4" />}
          label="Interest rate"
          value={`${rate.toFixed(2)}% p.a.`}
          hint="8.50% – 18.00%"
        >
          <input
            type="range"
            min={8.5}
            max={18}
            step={0.25}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            aria-label="Interest rate"
            className="h-1.5 w-full cursor-pointer accent-[#4736FE]"
          />
        </SliderRow>
      </div>

      {/* Summary */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-brand-25 px-4 py-3">
          <p className="text-[11px] font-medium text-slate-500">Total payable</p>
          <p className="mt-0.5 font-display text-[24px] font-bold leading-none text-brand-900">
            ₹{inr.format(Math.round(totalPayable))}
          </p>
        </div>
        <div className="rounded-2xl bg-[#F3FCE4] px-4 py-3">
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <TrendingDown className="h-3.5 w-3.5 text-lime-600" /> You save with Mynt Capital
          </p>
          <p className="mt-0.5 font-display text-[24px] font-bold leading-none text-brand-900">
            ₹{inr.format(Math.round(emi * years * 12 * 0.04))}
          </p>
        </div>
      </div>

      {eligible ? (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-lime-500/40 bg-[#F3FCE4] px-4 py-3.5">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime-600" />
          <p className="text-[12.5px] leading-relaxed text-brand-900">
            <span className="font-semibold">You’re pre-eligible!</span> A Mynt Capital loan expert will call you within
            10 minutes to complete your paperless approval.
          </p>
        </div>
      ) : (
        <button type="button" onClick={() => setEligible(true)} className="btn-primary mt-5 w-full !py-3.5">
          Check my eligibility — it’s free
        </button>
      )}
      <p className="mt-3 text-center text-[11px] text-slate-400">
        Indicative only. Final rates depend on your credit profile and car model.
      </p>
    </Modal>
  );
}

function SliderRow({ icon, label, value, hint, children }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[12.5px] font-semibold text-brand-900">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-25 text-brand-400">
            {icon}
          </span>
          {label}
        </p>
        <p className="text-right">
          <span className="block text-[13px] font-bold text-brand-400">{value}</span>
          <span className="block text-[10.5px] text-slate-400">{hint}</span>
        </p>
      </div>
      {children}
    </div>
  );
}
