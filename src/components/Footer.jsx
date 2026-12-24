import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Play,
  ShieldCheck,
  Smartphone,
  Twitter,
  Youtube,
} from 'lucide-react';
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

export default function Footer({ onOpenEmi, onOpenCity, onOpenAction }) {
  const linkClass =
    'inline-flex items-center gap-1.5 text-left text-[13px] font-medium text-slate-600 transition hover:text-brand-400';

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
    <footer id="footer" className="scroll-mt-24 bg-slate-100">
      <div className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_repeat(3,0.8fr)]">
          {/* Brand + corporate */}
          <div>
            <Link to="/" aria-label="Cynt Cars home" className="inline-block">
              <CyntLogo variant="brand" />
            </Link>

            <p className="mt-4 max-w-[390px] font-sans text-[28px] font-bold leading-[1.04] tracking-[-0.035em] text-slate-900 sm:text-[32px]">
              Better drives, better lives
            </p>

            <div className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-slate-500">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-slate-700">Corporate office</p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>
                  <span className="font-semibold text-slate-800">Cynt Cars Services Private Limited</span>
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
                <Mail className="h-4 w-4 shrink-0 text-brand-300" />
                <a href="mailto:hello@cyntcars.com" className="transition hover:text-brand-400">
                  hello@cyntcars.com
                </a>
              </p>
              <p className="text-[11.5px] text-slate-400">
                CIN: U74999MH2024PTC412345 · GSTIN: 27AABCY1234F1Z5
              </p>
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-300" />
              RBI Registered NBFC
            </span>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] ?? Instagram;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-300"
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                to="/#app"
                aria-label="Get Cynt Cars on Google Play"
                className="inline-flex items-center gap-2.5 rounded-xl bg-slate-900 px-4 py-2 text-white transition hover:bg-brand-300"
              >
                <Play className="h-4 w-4 fill-current" />
                <span className="text-left leading-tight">
                  <span className="block text-[8.5px] font-medium uppercase tracking-[0.12em] opacity-70">
                    Get it on
                  </span>
                  <span className="block text-[12.5px] font-bold">Google Play</span>
                </span>
              </Link>
              <Link
                to="/#app"
                aria-label="Download Cynt Cars on the App Store"
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 transition hover:border-brand-300 hover:text-brand-300"
              >
                <Smartphone className="h-4 w-4" />
                <span className="text-left leading-tight">
                  <span className="block text-[8.5px] font-medium uppercase tracking-[0.12em] text-slate-500">
                    Download on the
                  </span>
                  <span className="block text-[12.5px] font-bold">App Store</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-sans text-[15px] font-bold tracking-tight text-slate-900">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => {
                  const target = FOOTER_ACTION_MAP[link];
                  return (
                    <li key={link}>
                      {target?.to ? (
                        <Link to={target.to} className={linkClass}>
                          {link}
                        </Link>
                      ) : (
                        <button type="button" onClick={() => handleFooterLink(link)} className={linkClass}>
                          {link}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom legal bar + regions */}
        <div className="mt-9 border-t border-slate-200 pt-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-slate-500">
              {FOOTER_LEGAL_LINKS.map((legal) => (
                <Link key={legal.label} to={legal.to} className="transition hover:text-brand-400">
                  {legal.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-slate-500">
              <span className="font-semibold text-slate-900">India (EN)</span>
              <span className="h-3 w-px bg-slate-300" />
              <button
                type="button"
                onClick={() => onOpenAction?.('help')}
                className="transition hover:text-brand-400"
              >
                UAE
              </button>
              <button
                type="button"
                onClick={() => onOpenAction?.('help')}
                className="transition hover:text-brand-400"
              >
                Australia
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2 text-[11.5px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Cynt Cars Services Private Limited. All rights reserved.</p>
            <p>
              Made with care for Indian roads · <span className="font-semibold text-brand-400">cyntcars.com</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
