import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BadgeCheck, CheckCircle2, Lock, Phone, ShieldCheck, User } from 'lucide-react';
import Modal from './Modal';
import MyntLogo from './MyntLogo';
import { useApp } from '../context/AppContext';

const PERKS = [
  'Track your car orders and service bookings live',
  'Save cars, searches and EMI plans to your account',
  'Members-only price drops and Mynt Rewards points',
];

export default function LoginModal({ open, onClose }) {
  const { login } = useApp();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [step, setStep] = useState('phone'); // 'phone' | 'otp' | 'done'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (open) {
      setMode('login');
      setStep('phone');
      setName('');
      setPhone('');
      setOtp('');
      setError('');
      setNotice('');
    }
  }, [open]);

  const cleanPhone = phone.replace(/\D/g, '').slice(0, 10);

  const sendOtp = (e) => {
    e.preventDefault();
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setNotice('');
    setStep('otp');
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    if (otp.replace(/\D/g, '').length !== 6) {
      setError('Enter the 6-digit OTP sent to your phone.');
      return;
    }
    setError('');
    const displayName = name.trim() || `Mynt Member ${cleanPhone.slice(-4)}`;
    login?.({ name: displayName, phone: cleanPhone });
    setStep('done');
  };

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-4xl" labelledBy="login-modal-title">
      <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
        {/* Brand panel */}
        <div className="relative hidden overflow-hidden rounded-2xl bg-brand-300 p-7 text-white md:flex md:flex-col md:justify-between">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime/90 blur-[2px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full border-[22px] border-white/10"
            aria-hidden="true"
          />
          <div className="relative">
            <MyntLogo variant="white" />
          </div>
          <div className="relative">
            <p className="font-display text-[40px] font-bold leading-[0.95]">
              Better drives,
              <br />
              better lives.
            </p>
            <ul className="mt-5 space-y-3">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-white/85">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
          <p className="relative flex items-center gap-2 text-[11px] text-white/60">
            <ShieldCheck className="h-3.5 w-3.5 text-lime" />
            Your data is encrypted and never sold.
          </p>
        </div>

        {/* Form panel */}
        <div className="px-1 py-1 sm:px-4 sm:py-3">
          {step !== 'done' && (
            <div className="mb-5 inline-flex rounded-full bg-brand-25 p-1">
              {['login', 'signup'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    setStep('phone');
                    setError('');
                  }}
                  className={`rounded-full px-5 py-2 text-[12.5px] font-semibold transition ${
                    mode === m ? 'bg-brand-300 text-white shadow-pill' : 'text-brand-400 hover:text-brand-300'
                  }`}
                >
                  {m === 'login' ? 'Login' : 'Sign up'}
                </button>
              ))}
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={sendOtp} noValidate>
              <h3 id="login-modal-title" className="font-display text-[34px] font-bold leading-none text-brand-900">
                {mode === 'login' ? 'Welcome back to Mynt' : 'Create your Mynt account'}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                {mode === 'login'
                  ? 'Login with your mobile number to track orders, saved cars and more.'
                  : 'Sign up in seconds and unlock member pricing on every car.'}
              </p>

              <div className="mt-5 space-y-3.5">
                {mode === 'signup' && (
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-semibold text-brand-900">Full name</span>
                    <span className="relative block">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-300" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        autoComplete="name"
                        className="h-12 w-full rounded-2xl border border-brand-200 bg-white pl-11 pr-4 text-sm font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-4 focus:ring-brand-25"
                      />
                    </span>
                  </label>
                )}

                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-semibold text-brand-900">Mobile number</span>
                  <span className="relative flex items-center overflow-hidden rounded-2xl border border-brand-200 bg-white transition focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-25">
                    <span className="flex h-12 items-center gap-1.5 border-r border-slate-200 pl-4 pr-3 text-sm font-semibold text-brand-900">
                      <Phone className="h-4 w-4 text-brand-300" /> +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={cleanPhone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      autoComplete="tel"
                      className="h-12 w-full bg-transparent px-3.5 text-sm font-medium tracking-wide text-brand-900 outline-none placeholder:text-slate-400"
                    />
                  </span>
                </label>
              </div>

              {error && <p className="mt-3 text-[12.5px] font-medium text-red-500">{error}</p>}

              <button type="submit" className="btn-primary mt-5 w-full !py-3.5">
                Send OTP
              </button>

              <p className="mt-4 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
                <Lock className="mt-px h-3 w-3 shrink-0" />
                By continuing you agree to Mynt Cars’ Terms of Use and Privacy Policy.
              </p>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={verifyOtp} noValidate>
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setOtp('');
                  setError('');
                }}
                className="mb-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-400 hover:text-brand-300"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Change number
              </button>
              <h3 id="login-modal-title" className="font-display text-[34px] font-bold leading-none text-brand-900">
                Enter the 6-digit OTP
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                We sent a one-time password to <span className="font-semibold text-brand-900">+91 {cleanPhone}</span>.
              </p>

              <input
                type="text"
                inputMode="numeric"
                autoFocus
                value={otp.replace(/\D/g, '').slice(0, 6)}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="• • • • • •"
                aria-label="One-time password"
                className="mt-5 h-14 w-full rounded-2xl border border-brand-200 bg-brand-25/40 text-center text-2xl font-bold tracking-[0.5em] text-brand-900 outline-none transition placeholder:text-brand-200 focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-25"
              />
              <p className="mt-2 text-[11px] text-slate-400">Demo mode: enter any 6 digits to continue.</p>

              {error && <p className="mt-3 text-[12.5px] font-medium text-red-500">{error}</p>}
              {notice && <p className="mt-3 text-[12.5px] font-medium text-lime-600">{notice}</p>}

              <button type="submit" className="btn-primary mt-5 w-full !py-3.5">
                Verify &amp; continue
              </button>
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setOtp('');
                  setNotice(`A fresh 6-digit OTP has been sent to +91 ${cleanPhone}.`);
                }}
                className="mt-3 w-full text-center text-[12.5px] font-semibold text-brand-400 hover:text-brand-300"
              >
                Resend OTP
              </button>
            </form>
          )}

          {step === 'done' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="flex h-full flex-col items-center justify-center py-8 text-center"
            >
              <span className="relative mb-5 inline-flex h-20 w-20 items-center justify-center rounded-full bg-lime">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime/60" aria-hidden="true" />
                <CheckCircle2 className="relative h-10 w-10 text-brand-900" />
              </span>
              <h3 id="login-modal-title" className="font-display text-[36px] font-bold leading-none text-brand-900">
                {name.trim() ? `Welcome to Mynt, ${name.trim().split(' ')[0]}!` : `You’re logged in as +91 ${cleanPhone}!`}
              </h3>
              <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-slate-500">
                Your Mynt account is ready. Saved cars, orders and member-only price drops are now just a tap away.
              </p>
              <button type="button" onClick={onClose} className="btn-primary mt-6">
                Start exploring cars
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </Modal>
  );
}
