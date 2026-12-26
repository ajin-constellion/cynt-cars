import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Globe,
  Heart,
  LogOut,
  MapPin,
  Menu,
  Package,
  Search,
  User,
  X,
} from 'lucide-react';
import MyntLogo from './MyntLogo';
import SafeImage from './SafeImage';
import { useApp } from '../context/AppContext';
import {
  NAV_ITEMS,
  SEARCH_TRENDING,
  buildSearchIndex,
} from '../data/myntCarsData';
import { NEW_CARS, USED_CARS } from '../data/siteData';

const SEARCH_INDEX = buildSearchIndex();

const DESKTOP_NAV_IDS = ['buy', 'sell', 'loans', 'challan', 'check', 'insurance', 'new'];

const formatOrderAmount = (amount) =>
  amount > 0 ? `₹${Number(amount).toLocaleString('en-IN')}` : 'No payment';

const statusTone = (status) => {
  const s = String(status || '').toLowerCase();
  if (['paid', 'active', 'confirmed', 'completed', 'booked'].includes(s)) {
    return 'bg-[#F3FCE4] text-lime-600';
  }
  if (['requested', 'pending'].includes(s)) return 'bg-amber-50 text-amber-600';
  return 'bg-brand-25 text-brand-400';
};

function navIdForPath(pathname) {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/buy-used-car')) return 'buy';
  if (['/sell-used-cars', '/used-car-valuation', '/scrap-cars'].some((p) => pathname.startsWith(p))) return 'sell';
  if (pathname.startsWith('/loans')) return 'loans';
  if (pathname.startsWith('/vehicle-challan')) return 'challan';
  if (pathname.startsWith('/car-check')) return 'check';
  if (pathname.startsWith('/vehicle-insurance')) return 'insurance';
  if (pathname.startsWith('/new-cars')) return 'new';
  if (pathname.startsWith('/myntverse')) return 'myntverse';
  if (['/about', '/faqs', '/rc-transfer', '/contact', '/privacy-policy', '/terms'].some((p) => pathname.startsWith(p))) {
    return 'more';
  }
  return '';
}

function IndiaFlag() {
  return (
    <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px]" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      <rect width="24" height="5.33" fill="#FF9933" />
      <rect y="10.67" width="24" height="5.33" fill="#138808" />
      <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.7" />
      <circle cx="12" cy="8" r="0.5" fill="#000080" />
    </svg>
  );
}

export default function Header({ city, onOpenCity, onOpenLogin, onOpenAction, onOpenCar }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, orders, clearOrders, shortlist, toggleShortlist } = useApp();
  const activeNav = useMemo(() => navIdForPath(location.pathname), [location.pathname]);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // search state
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchWrapRef = useRef(null);
  const searchInputRef = useRef(null);
  const ordersRef = useRef(null);
  const userRef = useRef(null);

  const underlineId = hoveredNav ?? activeNav;

  const savedCars = useMemo(
    () =>
      shortlist
        .map((id) => {
          const used = USED_CARS.find((car) => car.id === id);
          if (used) {
            return { ...used, group: 'used', priceLabel: `₹${used.price.toFixed(2)} L` };
          }
          const fresh = NEW_CARS.find((car) => car.id === id);
          if (fresh) {
            return { ...fresh, group: 'new', priceLabel: `₹${fresh.price.toFixed(2)} L` };
          }
          return null;
        })
        .filter(Boolean),
    [shortlist],
  );

  const userInitials = user
    ? user.name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase()
    : '';

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 5);
    return SEARCH_INDEX.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q),
    ).slice(0, 6);
  }, [query]);

  // Close search dropdown on outside click
  useEffect(() => {
    const onDown = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
      if (ordersRef.current && !ordersRef.current.contains(e.target)) {
        setOrdersOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUserOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  // Track scroll for the white nav tier; close popovers on Escape/scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setOrdersOpen(false);
        setUserOpen(false);
        setMobileOpen(false);
      }
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setSearchOpen(false);
      setOrdersOpen(false);
      setUserOpen(false);
    };
    onScroll();
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Close menus/popovers whenever the route changes
  useEffect(() => {
    setHoveredNav(null);
    setMobileOpen(false);
    setSearchOpen(false);
    setOrdersOpen(false);
    setUserOpen(false);
  }, [location.pathname, location.search, location.hash]);

  const goTo = (to) => {
    setHoveredNav(null);
    setMobileOpen(false);
    setSearchOpen(false);
    setOrdersOpen(false);
    setUserOpen(false);
    navigate(to ?? '/');
  };

  const handleNavClick = (item) => {
    goTo(item.to ?? '/');
  };

  const handleMegaLink = (link) => {
    if (link.to) {
      goTo(link.to);
      return;
    }
    setHoveredNav(null);
    setMobileOpen(false);
    setSearchOpen(false);
    if (link.action === 'city') {
      onOpenCity?.();
    } else if (link.action) {
      onOpenAction?.(link.action);
    }
  };

  const handleSearchPick = (item) => {
    setQuery(item.name);
    setSearchOpen(false);
    setMobileOpen(false);
    onOpenCar?.(item);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    setMobileOpen(false);
    if (query.trim() && results.length > 0) {
      handleSearchPick(results[0]);
      return;
    }
    goTo('/buy-used-car');
  };

  const activeMenu = NAV_ITEMS.find((item) => item.id === hoveredNav && item.columns?.length) || null;
  const baseNav = NAV_ITEMS.filter((item) => DESKTOP_NAV_IDS.includes(item.id));
  const homeNav = NAV_ITEMS.find((item) => item.id === 'home');
  const desktopNav = scrolled && homeNav ? [homeNav, ...baseNav] : baseNav;

  return (
    <header className="sticky top-0 z-50 w-full" id="top">
      {/* ---------------------------------------------------------------- */}
      {/* Tier 1 — Country / city utility strip (solid brand blue)          */}
      {/* ---------------------------------------------------------------- */}
      <div className="border-b border-white/20 bg-brand-300 text-white">
        <div className="mx-auto flex h-9 max-w-[1180px] items-center justify-between gap-4 px-4 text-[11.5px] sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-white/85">
              <IndiaFlag />
              India (EN)
            </span>
            <span className="hidden h-3 w-px bg-white/25 sm:block" />
            <span className="hidden items-center gap-1.5 text-white/65 md:flex">
              <Globe className="h-3.5 w-3.5" />
              Better drives, better lives
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCity}
              className="group inline-flex items-center gap-1.5 rounded-full px-1 py-0.5 text-white transition hover:text-lime"
              aria-label={`Change city, currently ${city}`}
            >
              <MapPin className="h-3.5 w-3.5 text-white/80 transition group-hover:scale-110" />
              <span className="font-semibold">{city}</span>
              <span className="hidden text-white/60 sm:inline">· Change city</span>
            </button>
            <span className="hidden h-3 w-px bg-white/25 sm:block" />
            <Link to="/contact" className="hidden items-center gap-1 text-white/70 transition hover:text-lime sm:inline-flex">
              Find a Mynt hub
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Tier 2 — Primary brand & search bar                              */}
      {/* ---------------------------------------------------------------- */}
      <div className="bg-brand-300">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:h-[76px]">
          <Link
            to="/"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.02]"
            aria-label="Mynt Cars home"
          >
            <MyntLogo variant="white" />
          </Link>

          {/* Search */}
          <div
            ref={searchWrapRef}
            onBlur={(e) => {
              if (!searchWrapRef.current?.contains(e.relatedTarget)) setSearchOpen(false);
            }}
            className="relative ml-auto hidden min-w-0 flex-1 md:block lg:mx-auto lg:max-w-[560px]"
          >
            <form onSubmit={submitSearch} role="search" className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-brand-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search by car brand, model or budget…"
                aria-label="Search cars"
                className="h-11 w-full rounded-full border-2 border-transparent bg-white pl-11 pr-24 text-sm font-medium text-brand-900 placeholder:text-slate-400 outline-none transition focus:border-lime"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 inline-flex h-8 -translate-y-1/2 items-center gap-1 rounded-full bg-brand-300 px-3.5 text-[12px] font-semibold text-white transition hover:bg-brand-400"
              >
                Search
              </button>
            </form>

            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-0 right-0 top-[calc(100%+10px)] z-50 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-mega"
                >
                  {!query.trim() && (
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Trending searches
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SEARCH_TRENDING.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setQuery(term);
                              searchInputRef.current?.focus();
                            }}
                            className="rounded-full bg-brand-25 px-3 py-1 text-[12px] font-medium text-brand-400 transition hover:bg-brand-300 hover:text-white"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="max-h-[340px] overflow-y-auto p-2">
                    {results.length === 0 ? (
                      <div className="px-3 py-6 text-center">
                        <p className="text-sm font-semibold text-brand-900">No cars match “{query}”</p>
                        <p className="mt-1 text-xs text-slate-500">
                          Try a brand like Swift, Creta or Nexon, or browse all cars below.
                        </p>
                      </div>
                    ) : (
                      results.map((item) => (
                        <button
                          key={`${item.group}-${item.id}`}
                          type="button"
                          onClick={() => handleSearchPick(item)}
                          className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-brand-25"
                        >
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            className="h-11 w-16 shrink-0 rounded-lg"
                            fallback="linear-gradient(135deg, #4736FE, #2417B0)"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13.5px] font-semibold text-brand-900">
                              {item.name}
                            </span>
                            <span className="block truncate text-[11.5px] text-slate-500">{item.meta}</span>
                          </span>
                          <span className="shrink-0 text-right">
                            <span className="block text-[13px] font-bold text-brand-400">{item.price}</span>
                            <span className="block text-[10.5px] font-medium uppercase tracking-wide text-slate-400">
                              {item.type}
                            </span>
                          </span>
                        </button>
                      ))
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => goTo('/buy-used-car')}
                    className="flex w-full items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-3 text-[12.5px] font-semibold text-brand-400 transition hover:bg-brand-25"
                  >
                    View all cars
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
            {/* Orders & Saved */}
            <div ref={ordersRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setOrdersOpen((v) => !v);
                  setUserOpen(false);
                }}
                aria-label="Your orders and saved cars"
                aria-expanded={ordersOpen}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white/20"
              >
                <Package className="h-[18px] w-[18px]" />
                {(orders.length > 0 || shortlist.length > 0) && (
                  <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-lime px-1 text-[9px] font-extrabold leading-none text-brand-900 ring-2 ring-brand-300">
                    {orders.length + shortlist.length}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {ordersOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute right-0 top-[calc(100%+12px)] z-50 w-[340px] max-w-[calc(100vw-2rem)] origin-top-right rounded-2xl border border-brand-100 bg-white p-4 shadow-mega"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-bold text-brand-900">
                        Your orders {orders.length > 0 && <span className="text-brand-300">({orders.length})</span>}
                      </p>
                      {orders.length > 0 && (
                        <button
                          type="button"
                          onClick={clearOrders}
                          className="text-[11px] font-semibold text-slate-400 transition hover:text-red-500"
                        >
                          Clear all
                        </button>
                      )}
                    </div>

                    {orders.length === 0 ? (
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        No active orders yet. Book a car, inspection or service and track it right here.
                      </p>
                    ) : (
                      <div className="mt-2.5 max-h-[230px] space-y-2 overflow-y-auto pr-0.5">
                        {orders.map((order) => (
                          <div key={order.id} className="rounded-xl border border-slate-100 bg-slate-50/70 p-2.5">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-[12px] font-bold leading-snug text-brand-900">{order.title}</p>
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide ${statusTone(
                                  order.status,
                                )}`}
                              >
                                {order.status}
                              </span>
                            </div>
                            {order.subtitle && (
                              <p className="mt-0.5 text-[10.5px] leading-relaxed text-slate-500">{order.subtitle}</p>
                            )}
                            <div className="mt-1.5 flex items-center justify-between gap-2 text-[10.5px] font-semibold text-slate-400">
                              <span className="text-brand-400">{formatOrderAmount(order.amount)}</span>
                              <span>{order.date}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {savedCars.length > 0 && (
                      <div className="mt-3 border-t border-slate-100 pt-3">
                        <p className="text-[12px] font-bold text-brand-900">
                          Saved cars <span className="text-brand-300">({savedCars.length})</span>
                        </p>
                        <div className="mt-2 max-h-[180px] space-y-1 overflow-y-auto pr-0.5">
                          {savedCars.map((car) => (
                            <div key={car.id} className="flex items-center gap-2 rounded-xl px-1 py-1.5 hover:bg-brand-25">
                              <SafeImage
                                src={car.image}
                                alt={car.name}
                                className="h-9 w-12 shrink-0 rounded-lg"
                                fallback="linear-gradient(135deg, #4736FE, #2417B0)"
                              />
                              <Link
                                to={`/buy-used-car?q=${encodeURIComponent(car.name)}`}
                                onClick={() => setOrdersOpen(false)}
                                className="min-w-0 flex-1"
                              >
                                <span className="block truncate text-[12px] font-semibold text-brand-900">{car.name}</span>
                                <span className="block text-[10.5px] text-slate-500">{car.priceLabel}</span>
                              </Link>
                              <button
                                type="button"
                                onClick={() => toggleShortlist(car.id)}
                                aria-label={`Remove ${car.name} from shortlist`}
                                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-red-500 transition hover:bg-red-50"
                              >
                                <Heart className="h-3.5 w-3.5 fill-red-500" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                      <Link
                        to="/buy-used-car"
                        onClick={() => setOrdersOpen(false)}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-400 hover:text-brand-300"
                      >
                        Explore cars <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to="/rc-transfer"
                        onClick={() => setOrdersOpen(false)}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-400 hover:text-brand-300"
                      >
                        Track RC transfer <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Account menu / Login pill */}
            {user ? (
              <div ref={userRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setUserOpen((v) => !v);
                    setOrdersOpen(false);
                  }}
                  aria-label={`Account menu for ${user.name}`}
                  aria-expanded={userOpen}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-white pl-1.5 pr-2.5 text-[13px] font-semibold text-brand-400 transition hover:bg-lime hover:text-brand-900 sm:pr-3"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-[11px] font-extrabold text-brand-900">
                    {userInitials || <User className="h-3.5 w-3.5" />}
                  </span>
                  <span className="hidden max-w-[92px] truncate sm:inline">{user.name.split(' ')[0]}</span>
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${userOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {userOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute right-0 top-[calc(100%+12px)] z-50 w-64 origin-top-right rounded-2xl border border-brand-100 bg-white p-4 shadow-mega"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime text-[12px] font-extrabold text-brand-900">
                          {userInitials || <User className="h-4 w-4" />}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-bold text-brand-900">{user.name}</p>
                          <p className="truncate text-[11.5px] text-slate-500">+91 {user.phone || '—'}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setUserOpen(false);
                          setOrdersOpen(true);
                        }}
                        className="mt-3 flex w-full items-center justify-between rounded-xl bg-brand-25/70 px-3 py-2 text-[12px] font-semibold text-brand-400 transition hover:bg-brand-25"
                      >
                        Orders &amp; saved cars
                        <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-brand-900">
                          {orders.length + shortlist.length}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserOpen(false);
                          logout();
                        }}
                        className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-[12.5px] font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        <LogOut className="h-3.5 w-3.5" /> Log out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[13px] font-semibold text-brand-400 transition hover:bg-slate-900 hover:text-white"
              >
                <User className="h-[17px] w-[17px]" />
                <span className="hidden sm:inline">Login</span>
              </button>
            )}

            {/* Mobile menu */}
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Tier 3 — Secondary nav: blue at top, white once scrolled          */}
      {/* ---------------------------------------------------------------- */}
      <div
        className={`relative hidden transition-colors duration-500 lg:block ${
          scrolled
            ? 'border-b border-slate-200 bg-white text-slate-900 shadow-sm'
            : 'border-b border-white/30 bg-brand-300 text-white'
        }`}
        onMouseLeave={() => setHoveredNav(null)}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-12 max-w-[1180px] items-center justify-start gap-6 px-6"
        >
          {desktopNav.map((item) => {
            const isActive = activeNav === item.id;
            const isLit = underlineId === item.id;
            const hasDropdown = Boolean(item.columns?.length);
            const isDropdownOpen = hasDropdown && activeMenu?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredNav(item.id)}
                onFocus={() => setHoveredNav(item.id)}
                onClick={() => handleNavClick(item)}
                aria-expanded={hasDropdown ? isDropdownOpen : undefined}
                aria-haspopup={hasDropdown ? 'true' : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex h-12 items-center gap-1 whitespace-nowrap px-0.5 text-[14.5px] font-semibold transition-colors duration-200 ${
                  scrolled
                    ? isLit
                      ? 'text-brand-300'
                      : 'text-slate-800 hover:text-brand-300'
                    : isLit
                      ? 'text-white'
                      : 'text-white/95 hover:text-white'
                }`}
              >
                {item.label}
                {hasDropdown && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                )}
                {item.id === 'crashfree' && (
                  <span className="ml-0.5 rounded-full bg-lime px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-brand-900">
                    CSR
                  </span>
                )}
                {isLit && (
                  <motion.span
                    layoutId="nav-underline"
                    className={`absolute inset-x-0 bottom-0 h-1 rounded-t-full ${
                      scrolled ? 'bg-brand-300' : 'bg-white'
                    }`}
                    transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mega menu panel */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              key={activeMenu.id}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-40"
            >
              <div className="mx-auto max-w-[1180px] px-6">
                <div className="grid grid-cols-12 gap-6 overflow-hidden rounded-b-3xl border border-t-0 border-brand-100 bg-white p-6 shadow-mega">
                  {/* Link columns */}
                  <div className="col-span-8 grid grid-cols-3 gap-6">
                    {activeMenu.columns.map((col) => (
                      <div key={col.title}>
                        <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                          {col.title}
                        </p>
                        {col.compact ? (
                          <div className="flex flex-wrap gap-1.5">
                            {col.links.map((link) => (
                              <button
                                key={link.label}
                                type="button"
                                onClick={() => handleMegaLink(link)}
                                className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-900 transition hover:border-brand-300 hover:bg-brand-25 hover:text-brand-400"
                              >
                                {link.label}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <ul className="space-y-0.5">
                            {col.links.map((link, i) => (
                              <motion.li
                                key={link.label}
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.03 + i * 0.025, duration: 0.22 }}
                              >
                                <button
                                  type="button"
                                  onClick={() => handleMegaLink(link)}
                                  className="group flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition hover:bg-brand-25"
                                >
                                  <span className="text-[13.5px] font-medium text-brand-900 transition group-hover:text-brand-400">
                                    {link.label}
                                  </span>
                                  <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400 transition group-hover:text-brand-400">
                                    {link.meta}
                                    <ChevronRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                  </span>
                                </button>
                              </motion.li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Featured card */}
                  <div className="col-span-4">
                    <div className="relative h-full min-h-[240px] overflow-hidden rounded-2xl bg-brand-900">
                      <SafeImage
                        src={activeMenu.featured.image}
                        alt={activeMenu.featured.title}
                        className="absolute inset-0 h-full w-full"
                        imgClassName="transition duration-700 hover:scale-105"
                        fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                      />
                      <div className="absolute inset-0 bg-brand-900/35" aria-hidden="true" />
                      <div className={`absolute inset-0 bg-gradient-to-tr ${activeMenu.featured.tint} opacity-80 mix-blend-multiply`} />
                      <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                        <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-lime px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-brand-900">
                          {activeMenu.featured.badge}
                        </span>
                        <p className="font-display text-[27px] font-bold leading-[0.98]">
                          {activeMenu.featured.title}
                        </p>
                        <p className="mt-2 max-w-[280px] text-[12.5px] leading-relaxed text-white/80">
                          {activeMenu.featured.text}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            activeMenu.featured.to ? goTo(activeMenu.featured.to) : handleNavClick(activeMenu)
                          }
                          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-brand-400 transition hover:bg-lime hover:text-brand-900"
                        >
                          {activeMenu.featured.cta}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Mobile drawer (nav + search)                                     */}
      {/* ---------------------------------------------------------------- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden border-b border-slate-200 bg-white shadow-mega lg:hidden"
          >
            <div className="max-h-[calc(100vh-108px)] space-y-4 overflow-y-auto px-4 py-4">
              <form onSubmit={submitSearch} role="search" className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search cars, brands, budgets…"
                  aria-label="Search cars"
                  className="h-11 w-full rounded-full border border-brand-200 bg-brand-25/60 pl-10 pr-4 text-sm font-medium text-brand-900 outline-none focus:border-brand-300"
                />
              </form>

              <div className="flex flex-wrap gap-1.5">
                {SEARCH_TRENDING.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full bg-brand-25 px-3 py-1 text-[12px] font-medium text-brand-400"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {query.trim() && (
                <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white p-1.5 shadow-card">
                  {results.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs text-slate-500">
                      No cars match “{query.trim()}”. Try Swift, Creta or Nexon.
                    </p>
                  ) : (
                    results.slice(0, 4).map((item) => (
                      <button
                        key={`m-${item.group}-${item.id}`}
                        type="button"
                        onClick={() => handleSearchPick(item)}
                        className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-brand-25"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="h-10 w-14 shrink-0 rounded-lg"
                          fallback="linear-gradient(135deg, #4736FE, #2417B0)"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-semibold text-brand-900">{item.name}</span>
                          <span className="block truncate text-[11px] text-slate-500">{item.meta}</span>
                        </span>
                        <span className="shrink-0 text-[12px] font-bold text-brand-400">{item.price}</span>
                      </button>
                    ))
                  )}
                </div>
              )}

              <ul className="divide-y divide-slate-100">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className="flex w-full items-center justify-between py-3 text-left"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[15px] font-semibold text-brand-900">{item.label}</span>
                        <span className="rounded-full bg-brand-25 px-2 py-0.5 text-[10.5px] font-semibold text-brand-400">
                          {item.highlight}
                        </span>
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="flex gap-2 pb-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCity?.();
                  }}
                  className="btn-ghost flex-1 !py-2.5"
                >
                  <MapPin className="h-4 w-4" /> {city}
                </button>
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      logout();
                    }}
                    className="btn-primary flex-1 !py-2.5"
                  >
                    <LogOut className="h-4 w-4" /> Logout ({user.name.split(' ')[0]})
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenLogin?.();
                    }}
                    className="btn-primary flex-1 !py-2.5"
                  >
                    <User className="h-4 w-4" /> Login
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
