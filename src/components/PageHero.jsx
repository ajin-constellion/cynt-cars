import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

/**
 * PageHero — branded inner-page banner shared by all routed pages.
 */
export default function PageHero({ eyebrow, title, highlight, description, breadcrumb = [], children, aside }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#3F2FFE] via-[#4332FE] to-[#4736FE] text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 top-6 h-72 w-72 rounded-full bg-[#6A5CFF] opacity-50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-[22%] h-72 w-72 rounded-full bg-lime/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[34%] bg-lime/90 lg:block"
        style={{ clipPath: 'polygon(28% 0, 100% 0, 100% 100%, 0 100%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px] px-4 pb-12 pt-7 sm:px-6 sm:pb-16 sm:pt-9">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-white/70">
          <Link to="/" className="inline-flex items-center gap-1 transition hover:text-lime">
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
          {breadcrumb.map((crumb) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-white/40" />
              {crumb.to ? (
                <Link to={crumb.to} className="transition hover:text-lime">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[720px]"
          >
            {eyebrow && (
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime ring-1 ring-inset ring-white/20 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                {eyebrow}
              </span>
            )}
            <h1 className="mt-4 font-display text-[46px] font-bold leading-[0.9] tracking-[-0.015em] sm:text-[62px] lg:text-[74px]">
              {title}
              {highlight ? (
                <>
                  {' '}
                  <span className="text-lime">{highlight}</span>
                </>
              ) : null}
            </h1>
            {description && (
              <p className="mt-4 max-w-[600px] text-[14.5px] leading-relaxed text-white/80 sm:text-[15.5px]">
                {description}
              </p>
            )}
            {children && <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>}
          </motion.div>

          {aside && (
            <motion.div
              initial={{ opacity: 0, x: 26 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative hidden lg:block"
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
