import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { AppContext } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import CityModal from './components/CityModal';
import LoginModal from './components/LoginModal';
import EmiModal from './components/EmiModal';
import CarDetailModal from './components/CarDetailModal';
import ActionModal from './components/ActionModal';
import { MORE_NEW_CARS, TRENDING_NEW_CARS } from './data/myntCarsData';
import { USED_CARS } from './data/siteData';
import { SERVICE_ACTIONS } from './data/serviceActions';

import HomePage from './pages/HomePage';
import BuyUsedCarsPage from './pages/BuyUsedCarsPage';
import NewCarsPage from './pages/NewCarsPage';
import SellCarPage from './pages/SellCarPage';
import LoansPage from './pages/LoansPage';
import ChallanPage from './pages/ChallanPage';
import CarCheckPage from './pages/CarCheckPage';
import InsurancePage from './pages/InsurancePage';
import MyntVersePage from './pages/MyntVersePage';
import AboutPage from './pages/AboutPage';
import SupportPage from './pages/SupportPage';
import LegalPage from './pages/LegalPage';

const DEFAULT_EMI = { amount: 800000, rate: 10.99, years: 5, loanTitle: '' };

/* -------------------------------------------------------------------------- */
/* LocalStorage persistence helpers (keys: mynt_user, mynt_city, mynt_orders,  */
/* mynt_shortlist)                                                             */
/* -------------------------------------------------------------------------- */
const STORAGE_KEYS = {
  user: 'mynt_user',
  city: 'mynt_city',
  orders: 'mynt_orders',
  shortlist: 'mynt_shortlist',
};

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — keep in-memory state */
  }
}

function readCity(fallback = 'Mumbai') {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.city) || fallback;
  } catch {
    return fallback;
  }
}

function writeCity(city) {
  try {
    window.localStorage.setItem(STORAGE_KEYS.city, city);
  } catch {
    /* storage unavailable */
  }
}

/* -------------------------------------------------------------------------- */
/* ScrollToTop — resets scroll on navigation, honours #hash deep links         */
/* -------------------------------------------------------------------------- */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-brand-25 py-20 sm:py-28">
      <div className="mx-auto max-w-[720px] px-4 text-center sm:px-6">
        <span className="eyebrow bg-white">
          <Compass className="h-3.5 w-3.5" />
          Error 404
        </span>
        <h1 className="mt-5 font-display text-[72px] font-bold leading-[0.9] text-brand-900 sm:text-[96px]">
          Wrong <span className="text-brand-300">turn.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[460px] text-[14.5px] leading-relaxed text-slate-500">
          The page you were looking for has moved or never existed. Let’s get you back to the good stuff — buying,
          selling, financing and caring for your car.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-primary !px-7 !py-3.5">
            Back to home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/buy-used-car" className="btn-ghost !px-7 !py-3.5">
            Browse used cars
          </Link>
        </div>
      </div>
    </section>
  );
}

function AppShell() {
  const [city, setCity] = useState(() => readCity('Mumbai'));
  const [user, setUser] = useState(() => readJson(STORAGE_KEYS.user, null));
  const [orders, setOrders] = useState(() => {
    const stored = readJson(STORAGE_KEYS.orders, []);
    return Array.isArray(stored) ? stored : [];
  });
  const [shortlist, setShortlist] = useState(() => {
    const stored = readJson(STORAGE_KEYS.shortlist, []);
    return Array.isArray(stored) ? stored : [];
  });
  const [cityOpen, setCityOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [emiOpen, setEmiOpen] = useState(false);
  const [emiConfig, setEmiConfig] = useState(DEFAULT_EMI);
  const [carDetail, setCarDetail] = useState(null);
  const [actionId, setActionId] = useState(null);
  const [toast, setToast] = useState('');

  const notify = useCallback((message) => setToast(message), []);

  /* Persist global app state to localStorage */
  useEffect(() => {
    if (user) writeJson(STORAGE_KEYS.user, user);
    else {
      try {
        window.localStorage.removeItem(STORAGE_KEYS.user);
      } catch {
        /* ignore */
      }
    }
  }, [user]);

  useEffect(() => {
    writeCity(city);
  }, [city]);

  useEffect(() => {
    writeJson(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    writeJson(STORAGE_KEYS.shortlist, shortlist);
  }, [shortlist]);

  const login = useCallback((nextUser) => {
    if (!nextUser) return;
    const cleanPhone = String(nextUser.phone ?? '').replace(/\D/g, '').slice(-10);
    const cleanName = String(nextUser.name ?? '').trim() || 'Mynt Member';
    setUser({ name: cleanName, phone: cleanPhone });
    setToast(`Welcome, ${cleanName.split(' ')[0]}! You’re logged in.`);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToast('You’ve been logged out.');
  }, []);

  const addOrder = useCallback((order) => {
    if (!order) return;
    const normalized = {
      id: order.id || `MYNT-ORD-${Date.now().toString().slice(-8)}`,
      type: order.type || 'order',
      title: order.title || 'Mynt order',
      subtitle: order.subtitle || '',
      amount: Number(order.amount) || 0,
      status: order.status || 'Confirmed',
      date:
        order.date ||
        new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    };
    setOrders((prev) => {
      const exists = prev.some((item) => item.id === normalized.id);
      if (exists) return prev.map((item) => (item.id === normalized.id ? normalized : item));
      return [normalized, ...prev];
    });
  }, []);

  const clearOrders = useCallback(() => setOrders([]), []);

  const toggleShortlist = useCallback((id) => {
    if (!id) return;
    setShortlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  const openEmi = useCallback((config = {}) => {
    const next = typeof config === 'number' ? { amount: config } : config;
    setCarDetail(null);
    setActionId(null);
    setEmiConfig({
      amount: next.amount ?? DEFAULT_EMI.amount,
      rate: next.rate ?? DEFAULT_EMI.rate,
      years: next.years ?? DEFAULT_EMI.years,
      loanTitle: next.loanTitle ?? '',
    });
    setEmiOpen(true);
  }, []);

  const openCar = useCallback((car, kind = 'used') => {
    if (!car) return;
    setActionId(null);
    setEmiOpen(false);
    setCarDetail({ car, kind });
  }, []);

  const openCarFromSearch = useCallback(
    (item) => {
      if (!item) return;
      const source = item.group === 'new' ? [...TRENDING_NEW_CARS, ...MORE_NEW_CARS] : USED_CARS;
      const car = source.find((entry) => entry.id === item.id);
      if (car) openCar(car, item.group === 'new' ? 'new' : 'used');
    },
    [openCar],
  );

  const openAction = useCallback((id) => {
    if (!id || !SERVICE_ACTIONS[id]) return;
    setCarDetail(null);
    setEmiOpen(false);
    setActionId(id);
  }, []);

  const handleCitySelect = useCallback((nextCity, options = {}) => {
    if (!nextCity) return;
    setCity(nextCity);
    if (!options.silent) {
      setToast(`City updated to ${nextCity} — showing cars, prices and offers near you.`);
    }
  }, []);

  const closeCity = useCallback(() => setCityOpen(false), []);
  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const closeEmi = useCallback(() => setEmiOpen(false), []);
  const closeCar = useCallback(() => setCarDetail(null), []);
  const closeAction = useCallback(() => setActionId(null), []);
  const openCity = useCallback(() => setCityOpen(true), []);
  const openLogin = useCallback(() => setLoginOpen(true), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 3400);
    return () => clearTimeout(timer);
  }, [toast]);

  const activeAction = actionId ? SERVICE_ACTIONS[actionId] : null;

  const appValue = useMemo(
    () => ({
      city,
      setCity: handleCitySelect,
      onOpenCity: openCity,
      onOpenLogin: openLogin,
      onOpenEmi: openEmi,
      onOpenCar: openCar,
      onOpenAction: openAction,
      notify,
      user,
      login,
      logout,
      orders,
      addOrder,
      clearOrders,
      shortlist,
      toggleShortlist,
    }),
    [
      city,
      handleCitySelect,
      openCity,
      openLogin,
      openEmi,
      openCar,
      openAction,
      notify,
      user,
      login,
      logout,
      orders,
      addOrder,
      clearOrders,
      shortlist,
      toggleShortlist,
    ],
  );

  return (
    <AppContext.Provider value={appValue}>
      <div className="min-h-screen bg-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-brand-300 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollToTop />

        <Header
          city={city}
          onOpenCity={openCity}
          onOpenLogin={openLogin}
          onOpenAction={openAction}
          onOpenCar={openCarFromSearch}
        />

        <main id="main-content" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/buy-used-car" element={<BuyUsedCarsPage />} />
            <Route path="/new-cars" element={<NewCarsPage />} />
            <Route path="/sell-used-cars" element={<SellCarPage />} />
            <Route path="/used-car-valuation" element={<SellCarPage />} />
            <Route path="/scrap-cars" element={<SellCarPage />} />
            <Route path="/loans" element={<LoansPage />} />
            <Route path="/vehicle-challan" element={<ChallanPage />} />
            <Route path="/car-check" element={<CarCheckPage />} />
            <Route path="/vehicle-insurance" element={<InsurancePage />} />
            <Route path="/myntverse" element={<MyntVersePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faqs" element={<SupportPage />} />
            <Route path="/rc-transfer" element={<SupportPage />} />
            <Route path="/contact" element={<SupportPage />} />
            <Route path="/privacy-policy" element={<LegalPage />} />
            <Route path="/terms" element={<LegalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer onOpenEmi={openEmi} onOpenCity={openCity} onOpenAction={openAction} />

        {/* Modals */}
        <CityModal open={cityOpen} onClose={closeCity} currentCity={city} onSelect={handleCitySelect} />
        <LoginModal open={loginOpen} onClose={closeLogin} />
        <EmiModal
          open={emiOpen}
          onClose={closeEmi}
          defaultAmount={emiConfig.amount}
          defaultRate={emiConfig.rate}
          defaultYears={emiConfig.years}
          loanTitle={emiConfig.loanTitle}
        />
        <CarDetailModal detail={carDetail} onClose={closeCar} onOpenEmi={openEmi} onNotify={notify} />
        <ActionModal action={activeAction} onClose={closeAction} />

        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key="app-toast"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 left-1/2 z-[130] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-2.5 rounded-2xl bg-brand-900 px-4 py-3 text-[12.5px] font-medium text-white shadow-mega"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime text-brand-900">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
