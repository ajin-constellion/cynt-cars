import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react';
import CyntLogo from './CyntLogo';
import { FOOTER_COLUMNS, SOCIAL_LINKS } from '../data/cyntCarsData';
import { FOOTER_ACTION_MAP, FOOTER_LEGAL_LINKS } from '../data/serviceActions';

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  linkedin: Linkedin,
  twitter: Twitter,
};

/* Tiny crisp SVG flags (emoji flags don't render on Windows) */
function Flag({ code }) {
  if (code === 'IN') {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[3px]" aria-hidden="true">
        <rect width="24" height="16" fill="#fff" />
        <rect width="24" height="5.33" fill="#FF9933" />
        <rect y="10.67" width="24" height="5.33" fill="#138808" />
        <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.7" />
        <circle cx="12" cy="8" r="0.5" fill="#000080" />
      </svg>
    );
  }
  if (code === 'AE') {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[3px]" aria-hidden="true">
        <rect width="24" height="16" fill="#fff" />
        <rect width="24" height="5.33" fill="#00732F" />
        <rect y="10.67" width="24" height="5.33" fill="#000" />
        <rect width="7" height="16" fill="#FF0000" />
      </svg>
    );
  }
  if (code === 'SG') {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[3px]" aria-hidden="true">
        <rect width="24" height="16" fill="#fff" />
        <rect width="24" height="8" fill="#EF3340" />
        <circle cx="6.5" cy="4" r="2.3" fill="#fff" />
        <circle cx="7.6" cy="4" r="2" fill="#EF3340" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[3px]" aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="3.2" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="5" />
      <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="2.8" />
    </svg>
  );
}

const GLOBAL_FLAGS = [
  { code: 'IN', label: 'India', active: true },
  { code: 'AE', label: 'UAE', active: false },
  { code: 'SG', label: 'Singapore', active: false },
  { code: 'GB', label: 'United Kingdom', active: false },
];

export default function Footer({ onOpenEmi, onOpenCity, onOpenAction }) {
  const linkClass =
    'group inline-flex items-center gap-1.5 text-left text-[13px] font-medium text-slate-600 transition hover:text-brand-400';

  const handleFooterLink = (label) => {
    const target = FOOTER_ACTION_MAP[label] ?? { action: 'help' };
    if (target.action === 'city') {
      onOpenCity?.();
    } else if (target.emi) {
      onOpenEmi?.({ amount: 800000, rate: 10.99, years: 5, loanTitle: '' });
    } else if (target.action) {
      onOpenAction?.(target.action);
    }
  };

  return (
    <footer id="footer" className="scroll-mt-24 border-t border-slate-200 bg-slate-100">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_repeat(3,0.85fr)]">
          {/* Brand + corporate */}
          <div>
            <Link to="/" aria-label="Cynt Cars home" className="inline-block">
              <CyntLogo variant="brand" />
            </Link>
            <p className="mt-5 font-display text-[34px] font-bold leading-[0.95] text-brand-900">
              Better drives,
              <br />
              <span className="text-brand-300">better lives.</span>
            </p>

            <div className="mt-5 space-y-2.5 text-[12.5px] leading-relaxed text-slate-500">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>
                  <span className="font-semibold text-brand-900">Cynt Cars Services Private Limited</span>
                  <br />
                  Cynt Tower, 4th Floor, Andheri East, Mumbai, Maharashtra 400069
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brand-300" />
                <a href="tel:18002671111" className="transition hover:text-brand-400">
                  1800-267-1111 (toll-free, 24×7)
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a href="mailto:hello@cyntcars.com" className="transition hover:text-brand-400">
                  hello@cyntcars.com
                </a>
              </p>
              <p className="text-[11.5px] text-slate-400">
                CIN: U74999MH2024PTC412345 · GSTIN: 27AABCY1234F1Z5
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] ?? Instagram;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-300 hover:text-white"
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-[19px] font-bold uppercase tracking-[0.06em] text-brand-900">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => {
                  const target = FOOTER_ACTION_MAP[link];
                  const inner = (
                    <>
                      <span className="h-1 w-1 rounded-full bg-brand-200 transition group-hover:w-3 group-hover:bg-brand-300" />
                      {link}
                    </>
                  );
                  return (
                    <li key={link}>
                      {target?.to ? (
                        <Link to={target.to} className={linkClass}>
                          {inner}
                        </Link>
                      ) : (
                        <button type="button" onClick={() => handleFooterLink(link)} className={linkClass}>
                          {inner}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Global flags + legal */}
        <div className="mt-12 flex flex-col gap-5 border-t border-slate-200 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Cynt globally
            </span>
            {GLOBAL_FLAGS.map((flag) => (
              <span
                key={flag.code}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold ${
                  flag.active
                    ? 'border-brand-300 bg-white text-brand-400 shadow-sm'
                    : 'border-slate-200 bg-white/60 text-slate-500'
                }`}
              >
                <Flag code={flag.code} />
                {flag.label}
                {flag.active ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-500" />
                ) : (
                  <span className="text-[10px] font-medium text-slate-400">Soon</span>
                )}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-slate-500">
            {FOOTER_LEGAL_LINKS.map((legal) => (
              <Link key={legal.label} to={legal.to} className="transition hover:text-brand-400">
                {legal.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-[11.5px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Cynt Cars Services Private Limited. All rights reserved.</p>
          <p>
            Made with care for Indian roads · <span className="font-semibold text-brand-400">cyntcars.com</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
