import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Globe,
  MapPin,
  Menu,
  Package,
  Search,
  User,
  X,
} from 'lucide-react';
import CyntLogo from './CyntLogo';
import SafeImage from './SafeImage';
import {
  NAV_ITEMS,
  SEARCH_TRENDING,
  buildSearchIndex,
} from '../data/cyntCarsData';

const SEARCH_INDEX = buildSearchIndex();

function navIdForPath(pathname) {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/buy-used-car')) return 'buy';
  if (['/sell-used-cars', '/used-car-valuation', '/scrap-cars'].some((p) => pathname.startsWith(p))) return 'sell';
  if (pathname.startsWith('/loans')) return 'loans';
  if (pathname.startsWith('/vehicle-challan')) return 'challan';
  if (pathname.startsWith('/car-check')) return 'check';
  if (pathname.startsWith('/vehicle-insurance')) return 'insurance';
  if (pathname.startsWith('/new-cars')) return 'new';
  if (pathname.startsWith('/cyntverse')) return 'cyntverse';
  if (['/about', '/faqs', '/rc-transfer', '/contact', '/privacy-policy', '/terms'].some((p) => pathname.startsWith(p))) {
    return 'more';
  }
  return '';
}

export default function Header({ city, onOpenCity, onOpenLogin, onOpenAction, onOpenCar }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [nudgeOpen, setNudgeOpen] = useState(true);
  const activeNav = useMemo(() => navIdForPath(location.pathname), [location.pathname]);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

  // search state
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchWrapRef = useRef(null);
  const searchInputRef = useRef(null);
  const ordersRef = useRef(null);

  const underlineId = hoveredNav ?? activeNav;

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
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  // Close popovers on Escape or page scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setOrdersOpen(false);
        setMobileOpen(false);
      }
    };
    const onScroll = () => {
      setSearchOpen(false);
      setOrdersOpen(false);
    };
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
  }, [location.pathname, location.search, location.hash]);

  const goTo = (to) => {
    setHoveredNav(null);
    setMobileOpen(false);
    setSearchOpen(false);
    setOrdersOpen(false);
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

  return (
    <header className="sticky top-0 z-50 w-full" id="top">
      {/* ---------------------------------------------------------------- */}
      {/* Tier 1 — Dismissible Location Nudge bar                           */}
      {/* ---------------------------------------------------------------- */}
      <AnimatePresence initial={false}>
        {nudgeOpen && (
          <motion.div
            key="location-nudge"
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden bg-brand-25"
          >
            <div className="relative mx-auto flex max-w-[1320px] flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-9 py-2.5 sm:flex-nowrap sm:px-12">
              <svg
                viewBox="0 0 28 16"
                className="absolute -bottom-[9px] left-[86px] hidden h-3 w-5 drop-shadow-[0_2px_1px_rgba(71,54,254,0.08)] sm:block"
                aria-hidden="true"
              >
                <path d="M2 0h24L14 15 2 0z" fill="#EEF0FF" />
                <path d="M3 1h22L14 14 3 1z" fill="#EEF0FF" />
              </svg>

              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-lime-600" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-600" />
              </span>
              <p className="min-w-0 text-center text-[12px] font-medium leading-snug text-brand-900 sm:text-[13px]">
                <span className="hidden sm:inline">Namaste! </span>
                Your city is set to <span className="font-bold text-brand-400">{city}</span>
                <span className="hidden md:inline">
                  {' '}
                  — unlock{' '}
                  <span className="font-semibold text-brand-400">local price drops &amp; free doorstep inspection</span>.
                </span>
              </p>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setNudgeOpen(false);
                    onOpenCity?.();
                  }}
                  className="inline-flex shrink-0 items-center rounded-full border border-brand-300/30 bg-white px-3 py-1 text-[11.5px] font-semibold text-brand-400 transition hover:bg-brand-300 hover:text-white"
                >
                  Change location
                </button>
                <button
                  type="button"
                  onClick={() => setNudgeOpen(false)}
                  className="inline-flex shrink-0 items-center rounded-full bg-brand-300 px-3 py-1 text-[11.5px] font-semibold text-white transition hover:bg-brand-400"
                >
                  Continue
                </button>
              </div>
              <button
                type="button"
                aria-label="Dismiss location nudge"
                onClick={() => setNudgeOpen(false)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-brand-400/70 transition hover:bg-white hover:text-brand-400 sm:right-4"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------------------------------------------------------- */}
      {/* Tier 2 — Country / City utility strip                            */}
      {/* ---------------------------------------------------------------- */}
      <div className="bg-brand-900 text-white">
        <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between gap-4 px-4 text-[11.5px] sm:px-6">
          <p className="hidden items-center gap-2 text-white/60 md:flex">
            <span>Better drives, better lives</span>
            <span className="h-1 w-1 rounded-full bg-lime" />
            <span>India’s trusted car marketplace</span>
          </p>

          <div className="flex flex-1 items-center justify-between gap-3 md:flex-none md:justify-end">
            <button
              type="button"
              onClick={onOpenCity}
              className="group inline-flex items-center gap-1.5 rounded-full px-1 py-0.5 text-white/85 transition hover:text-lime"
              aria-label={`Change city, currently ${city}`}
            >
              <MapPin className="h-3.5 w-3.5 text-lime transition group-hover:scale-110" />
              <span className="font-medium text-white">{city}</span>
              <span className="text-white/40">·</span>
              <span className="text-white/60">Change city</span>
            </button>

            <span className="hidden h-3 w-px bg-white/15 sm:block" />

            <span className="inline-flex items-center gap-1.5 text-white/65">
              <Globe className="h-3.5 w-3.5" />
              India (EN)
            </span>

            <span className="hidden h-3 w-px bg-white/15 sm:block" />

            <Link to="/contact" className="hidden items-center gap-1 text-white/65 transition hover:text-lime sm:inline-flex">
              Find a Cynt hub
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Tier 3 — Primary brand & search bar                              */}
      {/* ---------------------------------------------------------------- */}
      <div className="bg-brand-300">
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:h-[76px]">
          <Link
            to="/"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.02]"
            aria-label="Cynt Cars home"
          >
            <CyntLogo variant="white" />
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
                className="h-11 w-full rounded-full border-2 border-transparent bg-white pl-11 pr-24 text-sm font-medium text-brand-900 placeholder:text-slate-400 shadow-[0_10px_30px_-12px_rgba(13,10,58,0.45)] outline-none transition focus:border-lime"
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
            {/* Orders */}
            <div ref={ordersRef} className="relative">
              <button
                type="button"
                onClick={() => setOrdersOpen((v) => !v)}
                aria-label="Your orders"
                aria-expanded={ordersOpen}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
              >
                <Package className="h-[18px] w-[18px]" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-lime ring-2 ring-brand-300" />
              </button>
              <AnimatePresence>
                {ordersOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute right-0 top-[calc(100%+12px)] z-50 w-72 origin-top-right rounded-2xl border border-brand-100 bg-white p-4 shadow-mega"
                  >
                    <p className="text-[13px] font-bold text-brand-900">Your orders</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      No active orders yet. Book a car, inspection or service and track it right here.
                    </p>
                    <button
                      type="button"
                      onClick={() => goTo('/buy-used-car')}
                      className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-400 hover:text-brand-300"
                    >
                      Explore cars <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Login pill */}
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-[13px] font-semibold text-white transition hover:bg-white hover:text-brand-400"
            >
              <User className="h-[17px] w-[17px]" />
              <span className="hidden sm:inline">Login</span>
            </button>

            {/* Mobile menu */}
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Tier 4 — Secondary nav + mega menus (desktop)                    */}
      {/* ---------------------------------------------------------------- */}
      <div
        className="relative hidden border-b border-slate-200/80 bg-white lg:block"
        onMouseLeave={() => setHoveredNav(null)}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-12 max-w-[1320px] items-center justify-between gap-2 px-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            const isLit = underlineId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredNav(item.id)}
                onFocus={() => setHoveredNav(item.id)}
                onClick={() => handleNavClick(item)}
                aria-expanded={item.columns?.length ? activeMenu?.id === item.id : undefined}
                aria-haspopup={item.columns?.length ? 'true' : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex h-12 items-center gap-1 px-1 text-[14px] font-medium transition-colors duration-200 ${
                  isLit ? 'text-brand-400' : 'text-brand-900/80 hover:text-brand-400'
                }`}
              >
                {item.label}
                {item.id === 'crashfree' && (
                  <span className="ml-0.5 rounded-full bg-lime px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-brand-900">
                    CSR
                  </span>
                )}
                {isLit && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 bottom-0 h-[4px] rounded-t-full bg-brand-300"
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
              <div className="mx-auto max-w-[1320px] px-6">
                <div className="grid grid-cols-12 gap-6 overflow-hidden rounded-b-3xl border border-t-0 border-brand-100 bg-white p-6 shadow-mega">
                  {/* Link columns */}
                  <div className="col-span-8 grid grid-cols-3 gap-6">
                    {activeMenu.columns.map((col) => (
                      <div key={col.title}>
                        <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                          {col.title}
                        </p>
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
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
