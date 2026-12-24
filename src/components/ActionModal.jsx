import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import Modal from './Modal';

/**
 * ActionModal — config-driven dialog for sell / car-check / manage / info flows.
 * `action` is an entry from SERVICE_ACTIONS (or null when closed).
 */
export default function ActionModal({ action, onClose }) {
  const [values, setValues] = useState({});
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setValues({});
    setError('');
    setDone(false);
  }, [action]);

  if (!action) {
    return <Modal open={false} onClose={onClose} labelledBy="action-modal-title" />;
  }

  const isInfo = action.kind === 'info';
  const fields = action.fields ?? [];

  const handleSubmit = (e) => {
    e.preventDefault();
    const firstEmpty = fields.find((field) => !String(values[field.name] ?? '').trim());
    if (firstEmpty) {
      setError(`Please enter ${firstEmpty.label.toLowerCase()}.`);
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <Modal
      open={Boolean(action)}
      onClose={onClose}
      title={done ? action.successTitle : action.title}
      subtitle={done || isInfo ? undefined : action.subtitle}
      maxWidth="max-w-lg"
      labelledBy="action-modal-title"
    >
      {isInfo ? (
        <div>
          {action.badge && (
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand-25 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-400">
              <Sparkles className="h-3 w-3" />
              {action.badge}
            </span>
          )}
          <div className="space-y-3">
            {action.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[13.5px] leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>
          <button type="button" onClick={onClose} className="btn-primary mt-6 w-full !py-3.5">
            {action.cta ?? 'Got it'}
          </button>
        </div>
      ) : done ? (
        <div className="text-center">
          <span className="relative mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime/60" aria-hidden="true" />
            <CheckCircle2 className="relative h-8 w-8 text-brand-900" />
          </span>
          {action.result && (
            <p className="mx-auto mb-3 inline-flex rounded-full bg-brand-25 px-4 py-1.5 text-[12.5px] font-bold text-brand-400">
              {action.result}
            </p>
          )}
          <p className="mx-auto max-w-md text-[13.5px] leading-relaxed text-slate-600">{action.successText}</p>
          <button type="button" onClick={onClose} className="btn-primary mt-6 w-full !py-3.5">
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {action.badge && (
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-brand-25 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-400">
              <Sparkles className="h-3 w-3" />
              {action.badge}
            </span>
          )}

          {fields.length > 0 && (
            <div className="grid gap-3.5 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field.name} className={field.name === 'phone' ? 'block sm:col-span-2' : 'block'}>
                  <span className="mb-1.5 block text-[12px] font-semibold text-brand-900">{field.label}</span>
                  <input
                    type={field.type ?? 'text'}
                    value={values[field.name] ?? ''}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }));
                      if (error) setError('');
                    }}
                    placeholder={field.placeholder}
                    className="h-12 w-full rounded-2xl border border-brand-200 bg-white px-4 text-sm font-medium text-brand-900 outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:ring-4 focus:ring-brand-25"
                  />
                </label>
              ))}
            </div>
          )}

          {error && <p className="mt-3 text-[12.5px] font-medium text-red-500">{error}</p>}

          <button type="submit" className="btn-primary mt-5 w-full !py-3.5">
            {action.cta}
            <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-400">
            Demo experience — no payment is collected and your details stay on this device.
          </p>
        </form>
      )}
    </Modal>
  );
}
