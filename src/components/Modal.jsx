import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Modal — shared animated dialog shell with a blurred backdrop and
 * spring entrance. Closes on Escape, backdrop click, or the X button.
 */
export default function Modal({ open, onClose, title, subtitle, children, maxWidth = 'max-w-lg', labelledBy }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-900/55 backdrop-blur-[6px]"
            aria-hidden="true"
          />

          <motion.div
            key="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            initial={{ opacity: 0, y: 48, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.8 }}
            className={`relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-mega sm:rounded-3xl ${maxWidth}`}
          >
            {(title || subtitle) && (
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
                <div>
                  {title && (
                    <h3 id={labelledBy} className="font-display text-[30px] font-bold leading-none text-brand-900">
                      {title}
                    </h3>
                  )}
                  {subtitle && <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{subtitle}</p>}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-brand-25 hover:text-brand-400"
                >
                  <X className="h-[18px] w-[18px]" />
                </button>
              </div>
            )}

            {!(title || subtitle) && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-brand-900 shadow-md ring-1 ring-black/5 backdrop-blur transition hover:bg-brand-25 hover:text-brand-400 sm:right-4 sm:top-4"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            )}

            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
