import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Phone,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import Modal from './Modal';
import SafeImage from './SafeImage';
import { useApp } from '../context/AppContext';

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

const parseLakhPrice = (price) => {
  if (typeof price === 'number') return price;
  const match = String(price).replace(/,/g, '').match(/([\d.]+)/);
  return match ? Number(match[1]) : 10;
};

/**
 * CarDetailModal — quick view / book dialog for a used or new car.
 * `detail` is { car, kind: 'used' | 'new' } or null when closed.
 */
export default function CarDetailModal({ detail, onClose, onOpenEmi, onNotify }) {
  const { addOrder, shortlist, toggleShortlist } = useApp();
  const [booked, setBooked] = useState(false);
  const car = detail?.car;
  const kind = detail?.kind ?? 'used';

  useEffect(() => {
    setBooked(false);
  }, [detail]);

  if (!car) {
    return <Modal open={false} onClose={onClose} labelledBy="car-detail-title" />;
  }

  const isNew = kind === 'new';
  const priceInLakh = parseLakhPrice(car.price);
  const amount = Math.round(priceInLakh * 100000);
  const bookingRef = `MYNT-${car.id.replace(/[^a-z0-9]/gi, '').slice(0, 4).toUpperCase()}-${String(
    Math.round(priceInLakh * 100),
  ).padStart(5, '0')}`;

  const handleEmi = () => {
    onOpenEmi?.({
      amount,
      rate: isNew ? 8.75 : 10.99,
      years: isNew ? 7 : 5,
      loanTitle: isNew ? 'New car loan' : 'Used car loan',
    });
  };

  const isShortlisted = shortlist.includes(car.id);

  const handleBook = () => {
    setBooked(true);
    addOrder?.({
      id: bookingRef,
      type: isNew ? 'enquiry' : 'booking',
      title: isNew ? `Best offer request · ${car.name}` : `Test drive booking · ${car.name}`,
      subtitle: isNew
        ? `${bookingRef} · New car enquiry`
        : `${bookingRef} · ${car.year} · ${car.km} · ${car.city}`,
      amount: 0,
      status: isNew ? 'Requested' : 'Confirmed',
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    });
    onNotify?.(
      isNew
        ? `Best offer requested for ${car.name} — our team will call you within 10 minutes.`
        : `${car.name} is reserved for you — our team will call within 10 minutes.`,
    );
  };

  return (
    <Modal open onClose={onClose} maxWidth="max-w-2xl" labelledBy="car-detail-title">
      <div>
        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl">
          <SafeImage
            src={car.image}
            alt={car.name}
            className="h-52 w-full sm:h-64"
            imgClassName="object-cover"
            fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-brand-400 shadow-sm backdrop-blur">
            <BadgeCheck className="h-3.5 w-3.5 text-brand-300" />
            {car.badge}
          </span>
          <button
            type="button"
            onClick={() => toggleShortlist?.(car.id)}
            aria-label={isShortlisted ? `Remove ${car.name} from shortlist` : `Save ${car.name} to shortlist`}
            aria-pressed={isShortlisted}
            className={`absolute right-14 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur transition ${
              isShortlisted
                ? 'bg-red-500 text-white'
                : 'bg-white/95 text-slate-500 hover:bg-white hover:text-red-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${isShortlisted ? 'fill-white' : ''}`} />
          </button>
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wide text-brand-900">
            {isNew ? 'New car' : car.tag}
          </span>
          {!isNew && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-brand-900/70 px-2.5 py-1 text-[10.5px] font-medium text-white backdrop-blur">
              <MapPin className="h-3 w-3" />
              {car.city}
            </span>
          )}
        </div>

        {/* Title + price */}
        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="car-detail-title" className="font-display text-[32px] font-bold leading-none text-brand-900">
              {car.name}
            </h2>
            <p className="mt-1.5 text-[12.5px] font-medium text-slate-500">
              {isNew ? car.meta : `${car.year} · ${car.km} · ${car.fuel} · ${car.transmission}`}
            </p>
          </div>
          <div className="text-right">
            {isNew ? (
              <p className="font-display text-[32px] font-bold leading-none text-brand-900">
                {car.price}
                <span className="ml-1 text-[11px] font-medium text-slate-400">onwards</span>
              </p>
            ) : (
              <>
                <p className="flex items-baseline justify-end gap-2">
                  <span className="font-display text-[32px] font-bold leading-none text-brand-900">
                    ₹{car.price.toFixed(2)} L
                  </span>
                  <span className="text-[12px] font-medium text-slate-400 line-through">
                    ₹{car.oldPrice.toFixed(2)} L
                  </span>
                </p>
                <p className="mt-1 text-[11.5px] font-semibold text-lime-600">{car.savings}</p>
              </>
            )}
          </div>
        </div>

        {/* Specs / highlights */}
        {isNew ? (
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {[
              ['Ex-showroom + RTO', 'Transparent on-road price'],
              ['Exchange bonus', 'Up to ₹25,000 extra'],
              ['EMI options', 'From 8.75% p.a.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-brand-25/70 px-3.5 py-3">
                <p className="text-[11px] font-semibold text-brand-400">{title}</p>
                <p className="mt-0.5 text-[12px] font-medium text-brand-900">{text}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {[
              [CalendarDays, 'Year', car.year],
              [Gauge, 'Kilometres', car.km],
              [Fuel, 'Fuel', car.fuel],
              [Settings2, 'Transmission', car.transmission],
              [MapPin, 'Location', car.city],
              [Wallet, 'EMI from', `${car.emi}/mo`],
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex items-center gap-2.5 rounded-2xl bg-brand-25/70 px-3 py-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-400">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</span>
                  <span className="block truncate text-[12.5px] font-bold text-brand-900">{value}</span>
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Assurance strip */}
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 rounded-2xl border border-brand-100 bg-white px-3.5 py-3 text-[11.5px] font-semibold text-brand-900">
          {isNew ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-300" /> 3-year warranty options
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-brand-300" /> Priority delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-300" /> Exchange your old car
              </span>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-300" /> 200+ quality checks
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-300" /> 12-month warranty
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-300" /> 5-day money-back
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-300" /> Free RC transfer
              </span>
            </>
          )}
        </div>

        {/* Booking state */}
        {booked ? (
          <div className="mt-4 rounded-2xl border border-lime-500/40 bg-[#F3FCE4] p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime-600" />
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-brand-900">
                  {isNew ? 'Best offer requested!' : 'Car reserved for you!'}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-brand-900/75">
                  Booking reference <span className="font-bold">{bookingRef}</span>. A Mynt expert will call you on{' '}
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Phone className="h-3 w-3" /> your registered number
                  </span>{' '}
                  within 10 minutes.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <button type="button" onClick={handleBook} className="btn-primary flex-1 !py-3.5">
            {isNew ? 'Get best offer' : 'Book now'}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button type="button" onClick={handleEmi} className="btn-ghost flex-1 !py-3.5">
            <Wallet className="h-4 w-4" />
            {isNew ? 'Check EMI' : `EMI from ${car.emi}/mo`}
          </button>
        </div>
        {!isNew && (
          <p className="mt-3 text-center text-[11px] text-slate-400">
            Full price ₹{inr.format(amount)} · Free doorstep test drive available in {car.city}.
          </p>
        )}
      </div>
    </Modal>
  );
}
