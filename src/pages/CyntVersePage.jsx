import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  Sparkles,
  User,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SafeImage from '../components/SafeImage';
import Reveal from '../components/Reveal';
import Modal from '../components/Modal';
import { ARTICLES, BLOG_CATEGORIES } from '../data/siteData';

const CATEGORY_TONES = {
  'Buying Guides': 'bg-brand-25 text-brand-400',
  EVs: 'bg-[#F3FCE4] text-lime-600',
  Maintenance: 'bg-amber-50 text-amber-700',
  'Road Safety': 'bg-red-50 text-red-600',
};

export default function CyntVersePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeArticle, setActiveArticle] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const categoryParam = searchParams.get('category');
  const category = BLOG_CATEGORIES.includes(categoryParam) ? categoryParam : 'All';

  const selectCategory = (next) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'All') params.delete('category');
    else params.set('category', next);
    setSearchParams(params, { replace: true });
  };

  const filtered = useMemo(
    () => (category === 'All' ? ARTICLES : ARTICLES.filter((article) => article.category === category)),
    [category],
  );

  const featured = filtered[0];
  const rest = filtered.slice(1);

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Enter a valid email address, e.g. you@example.com');
      return;
    }
    setEmailError('');
    setSubscribed(true);
  };

  return (
    <>
      <PageHero
        eyebrow="CyntVerse · Automotive blog & guides"
        title="Smarter car"
        highlight="stories & guides"
        description="Buying tips, EV explainers, maintenance checklists and road-safety lessons from Cynt engineers, detailers and driving experts — written for Indian roads and real budgets."
        breadcrumb={[{ label: 'CyntVerse' }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <BookOpen className="h-3.5 w-3.5" /> Inside CyntVerse
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                [`${ARTICLES.length}`, 'expert guides'],
                ['4', 'topics covered'],
                ['Weekly', 'new stories'],
                ['Free', 'forever'],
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
          New: EV buying guide 2026
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white ring-1 ring-inset ring-white/20">
          <CheckCircle2 className="h-4 w-4 text-lime" />
          Written by Cynt experts
        </span>
      </PageHero>

      <section className="bg-[#F7F7FF] py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          {/* Category pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Article categories">
              {BLOG_CATEGORIES.map((cat) => {
                const active = category === cat;
                const count = cat === 'All' ? ARTICLES.length : ARTICLES.filter((a) => a.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectCategory(cat)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[12.5px] font-semibold transition ${
                      active
                        ? 'border-brand-300 bg-brand-300 text-white shadow-pill'
                        : 'border-slate-200 bg-white text-brand-900/75 hover:border-brand-300 hover:text-brand-400'
                    }`}
                  >
                    {cat}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-white/20 text-white' : 'bg-brand-25 text-brand-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[12px] font-medium text-slate-500">
              Showing <span className="font-bold text-brand-900">{filtered.length}</span> article{filtered.length === 1 ? '' : 's'}
              {category !== 'All' ? ` in ${category}` : ''}
            </p>
          </div>

          {/* Featured article */}
          {featured && (
            <Reveal className="mt-6">
              <motion.article
                layout
                className="grid overflow-hidden rounded-[32px] border border-brand-100 bg-white shadow-card lg:grid-cols-[1.05fr_0.95fr]"
              >
                <button
                  type="button"
                  onClick={() => setActiveArticle(featured)}
                  aria-label={`Read ${featured.title}`}
                  className="group relative block text-left"
                >
                  <SafeImage
                    src={featured.image}
                    alt={featured.title}
                    className="h-[260px] w-full lg:h-full lg:min-h-[380px]"
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.05]"
                    fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/55 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[10.5px] font-extrabold uppercase tracking-wide text-brand-900">
                    Featured guide
                  </span>
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-brand-400 shadow-sm backdrop-blur">
                    {featured.readTime}
                  </span>
                </button>

                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-wide ${
                        CATEGORY_TONES[featured.category] ?? 'bg-brand-25 text-brand-400'
                      }`}
                    >
                      {featured.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-400">
                      <CalendarDays className="h-3.5 w-3.5" /> {featured.date}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-[38px] font-bold leading-[0.95] text-brand-900 sm:text-[46px]">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-500">{featured.excerpt}</p>

                  <div className="mt-5 flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-25 text-[11px] font-bold text-brand-400">
                      {featured.author
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                    <div className="text-[12px] leading-tight">
                      <p className="font-bold text-brand-900">{featured.author}</p>
                      <p className="mt-0.5 font-medium text-slate-400">CyntVerse editorial</p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(featured)}
                      className="btn-primary !px-6 !py-3"
                    >
                      Read the guide
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          )}

          {/* Grid */}
          {rest.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article, index) => (
                <Reveal key={article.id} delay={(index % 6) * 0.05} className="h-full">
                  <motion.article
                    layout
                    role="button"
                    tabIndex={0}
                    aria-label={`Read ${article.title}`}
                    onClick={() => setActiveArticle(article)}
                    onKeyDown={(e) => {
                      if (e.target !== e.currentTarget) return;
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveArticle(article);
                      }
                    }}
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className="card-lift group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-brand-100/70 bg-white shadow-card"
                  >
                    <div className="relative">
                      <SafeImage
                        src={article.image}
                        alt={article.title}
                        className="h-[180px] w-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-[1.06]"
                        fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
                      />
                      <span
                        className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide shadow-sm ${
                          CATEGORY_TONES[article.category] ?? 'bg-white text-brand-400'
                        }`}
                      >
                        {article.category}
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-brand-900/70 px-2.5 py-1 text-[10.5px] font-semibold text-white backdrop-blur">
                        <Clock className="h-3 w-3" /> {article.readTime}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <h3 className="text-[17px] font-bold leading-snug text-brand-900 transition group-hover:text-brand-400">
                        {article.title}
                      </h3>
                      <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-slate-500">{article.excerpt}</p>
                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3.5">
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-500">
                          <User className="h-3.5 w-3.5 text-brand-300" /> {article.author}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[12px] font-bold text-brand-400">
                          Read
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-dashed border-brand-200 bg-white px-6 py-10 text-center">
              <p className="text-[13.5px] font-medium text-slate-500">
                That’s the only guide in {category} for now — more are on the way. Try another topic or read the featured guide above.
              </p>
            </div>
          )}

          {/* Newsletter */}
          <Reveal className="mt-12">
            <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-8 text-white sm:px-10 sm:py-10">
              <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-20" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />
              <div className="relative grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-lime/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-lime ring-1 ring-inset ring-lime/30">
                    <Mail className="h-3.5 w-3.5" /> The CyntVerse weekly
                  </span>
                  <h2 className="mt-3 font-display text-[36px] font-bold leading-[0.95] sm:text-[44px]">
                    One useful car story, every Sunday.
                  </h2>
                  <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/70">
                    Buying tips, price-drop alerts and maintenance reminders — no spam, unsubscribe anytime.
                  </p>
                </div>
                <div>
                  {subscribed ? (
                    <div className="rounded-2xl bg-lime p-5 text-brand-900">
                      <p className="flex items-center gap-2 font-display text-[28px] font-bold leading-none">
                        <CheckCircle2 className="h-6 w-6" /> You’re on the list!
                      </p>
                      <p className="mt-2 text-[12.5px] font-medium leading-relaxed">
                        We’ll send the next CyntVerse digest to <span className="font-bold">{email}</span>.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={subscribe} noValidate className="flex flex-col gap-2 sm:flex-row">
                      <div className="flex-1">
                        <label htmlFor="newsletter-email" className="sr-only">
                          Email address
                        </label>
                        <input
                          id="newsletter-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setEmailError('');
                          }}
                          placeholder="you@example.com"
                          className="h-12 w-full rounded-full border border-white/20 bg-white px-5 text-[13.5px] font-medium text-brand-900 outline-none placeholder:text-slate-400 focus:border-lime"
                        />
                        {emailError && <p className="mt-1.5 pl-4 text-[11.5px] font-medium text-red-300">{emailError}</p>}
                      </div>
                      <button type="submit" className="btn-lime h-12 shrink-0 !px-6">
                        Subscribe <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[12.5px] font-medium text-slate-500">
            <span>Ready to put these tips to use?</span>
            <Link to="/buy-used-car" className="font-bold text-brand-400 hover:text-brand-300">
              Browse Cynt Assured cars
            </Link>
            <span className="text-slate-300">·</span>
            <Link to="/car-check" className="font-bold text-brand-400 hover:text-brand-300">
              Book a 200-point check
            </Link>
          </div>
        </div>
      </section>

      {/* Article reader */}
      <Modal open={Boolean(activeArticle)} onClose={() => setActiveArticle(null)} maxWidth="max-w-2xl">
        {activeArticle && (
          <article>
            <div className="relative overflow-hidden rounded-2xl">
              <SafeImage
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-52 w-full sm:h-64"
                fallback="linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/65 via-transparent to-transparent" />
              <span
                className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-wide ${
                  CATEGORY_TONES[activeArticle.category] ?? 'bg-white text-brand-400'
                }`}
              >
                {activeArticle.category}
              </span>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-brand-900/70 px-2.5 py-1 text-[10.5px] font-semibold text-white backdrop-blur">
                <Clock className="h-3 w-3" /> {activeArticle.readTime}
              </span>
            </div>

            <h2 className="mt-4 font-display text-[36px] font-bold leading-[0.95] text-brand-900 sm:text-[42px]">
              {activeArticle.title}
            </h2>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-bold text-brand-900">
                <User className="h-3.5 w-3.5 text-brand-300" /> {activeArticle.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-brand-300" /> {activeArticle.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-300" /> {activeArticle.readTime}
              </span>
            </div>

            <p className="mt-4 rounded-2xl bg-brand-25/70 px-4 py-3 text-[13.5px] font-semibold leading-relaxed text-brand-900">
              {activeArticle.excerpt}
            </p>

            <div className="mt-4 space-y-3.5">
              {activeArticle.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[13.5px] leading-[1.75] text-slate-600">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-[#F3FCE4] p-4">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-lime-600">
                <Sparkles className="h-4 w-4" /> Key takeaways
              </p>
              <ul className="mt-3 space-y-2">
                {activeArticle.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-[13px] font-medium text-brand-900">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-brand-900">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <Link to="/buy-used-car" onClick={() => setActiveArticle(null)} className="btn-primary flex-1 !py-3.5">
                Explore Cynt Assured cars <ArrowRight className="h-4 w-4" />
              </Link>
              <button type="button" onClick={() => setActiveArticle(null)} className="btn-ghost flex-1 !py-3.5">
                Back to CyntVerse
              </button>
            </div>
          </article>
        )}
      </Modal>
    </>
  );
}
