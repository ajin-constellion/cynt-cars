import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, LocateFixed, MapPin, Search, TrendingUp } from 'lucide-react';
import Modal from './Modal';
import { CITIES } from '../data/myntCarsData';

export default function CityModal({ open, onClose, currentCity, onSelect }) {
  const [query, setQuery] = useState('');
  const [locating, setLocating] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setLocating(false);
    }
  }, [open]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CITIES;
    return CITIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q),
    );
  }, [query]);

  const popular = filtered.filter((c) => c.popular);
  const others = filtered.filter((c) => !c.popular);

  const pick = (city) => {
    onSelect(city.name);
    onClose();
  };

  const detectLocation = () => {
    if (locating) return;
    setLocating(true);
    // Demo detection: resolves to the nearest Mynt hub city.
    timerRef.current = window.setTimeout(() => {
      setLocating(false);
      pick({ name: 'Mumbai' });
    }, 650);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Choose your city"
      subtitle="We’ll show you cars, prices and offers available near you."
      maxWidth="max-w-2xl"
      labelledBy="city-modal-title"
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-brand-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for your city…"
            aria-label="Search for your city"
            className="h-12 w-full rounded-full border border-brand-200 bg-brand-25/50 pl-11 pr-4 text-sm font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:bg-white"
          />
        </div>
        <button
          type="button"
          onClick={detectLocation}
          disabled={locating}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-4 text-[12.5px] font-semibold text-brand-400 transition hover:border-brand-300 hover:bg-brand-25 disabled:cursor-wait disabled:opacity-60"
        >
          <LocateFixed className={`h-4 w-4 ${locating ? 'animate-spin' : ''}`} />
          {locating ? 'Detecting…' : 'Detect my location'}
        </button>
      </div>

      {popular.length > 0 && (
        <div className="mt-5">
          <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            <TrendingUp className="h-3.5 w-3.5 text-brand-300" /> Popular cities
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {popular.map((city) => {
              const active = city.name === currentCity;
              return (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => pick(city)}
                  className={`group flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-left transition ${
                    active
                      ? 'border-brand-300 bg-brand-300 text-white shadow-pill'
                      : 'border-brand-100 bg-white text-brand-900 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-25'
                  }`}
                >
                  <span>
                    <span className="block text-[13.5px] font-semibold">{city.name}</span>
                    <span className={`block text-[11px] ${active ? 'text-white/70' : 'text-slate-400'}`}>
                      {city.cars} cars
                    </span>
                  </span>
                  {active ? (
                    <Check className="h-4 w-4 shrink-0 text-lime" />
                  ) : (
                    <MapPin className="h-4 w-4 shrink-0 text-brand-200 transition group-hover:text-brand-300" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {others.length > 0 && (
        <div className="mt-5">
          <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            All cities
          </p>
          <div className="flex flex-wrap gap-2">
            {others.map((city) => {
              const active = city.name === currentCity;
              return (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => pick(city)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition ${
                    active
                      ? 'border-brand-300 bg-brand-300 text-white'
                      : 'border-slate-200 bg-white text-brand-900/80 hover:border-brand-300 hover:text-brand-400'
                  }`}
                >
                  {city.name}
                  <span className={active ? 'text-white/60' : 'text-slate-400'}>· {city.state}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="mt-6 rounded-2xl bg-brand-25 px-4 py-6 text-center">
          <p className="text-sm font-semibold text-brand-900">We’re not in “{query}” yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Mynt Cars currently operates in 38 cities. Pick the nearest one above and we’ll take care of doorstep delivery.
          </p>
        </div>
      )}
    </Modal>
  );
}
