import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

/**
 * SnapCarousel — reusable horizontal snap-scrolling track with circular
 * prev/next arrow buttons. Slides should carry the `snap-start-item` class.
 */
export default function SnapCarousel({
  ariaLabel,
  header = null,
  children,
  className = '',
  trackClassName = '',
  showArrows = true,
  arrowTheme = 'light',
  trackId,
}) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return undefined;
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(el);
    // Re-check arrow availability when slides mount/unmount (filters) or images load.
    const mutationObserver =
      typeof MutationObserver !== 'undefined' ? new MutationObserver(update) : null;
    mutationObserver?.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    const timer = window.setTimeout(update, 250);
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const scrollByPage = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild;
    const gap = parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap || '20') || 20;
    const step = first ? first.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    // Scroll one card on compact screens, up to two cards on wide screens.
    const cards = el.clientWidth >= 900 ? 2 : 1;
    el.scrollBy({ left: direction * step * cards, behavior: 'smooth' });
  };

  const isDark = arrowTheme === 'dark';

  const arrowBase = `inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-35 ${
    isDark
      ? 'border-white/25 bg-white/10 text-white enabled:hover:border-lime enabled:hover:bg-lime enabled:hover:text-brand-900'
      : 'border-slate-200 bg-white text-brand-900 shadow-sm enabled:hover:border-brand-300 enabled:hover:bg-brand-300 enabled:hover:text-white enabled:active:scale-95'
  }`;

  return (
    <div className={`relative ${className}`}>
      {(header || showArrows) && (
        <div className="mb-6 flex items-end justify-between gap-4">
          <div className="min-w-0">{header}</div>
          {showArrows && (
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" onClick={() => scrollByPage(-1)} disabled={!canPrev} aria-label={`Previous ${ariaLabel}`} className={arrowBase}>
                <ArrowLeft className="h-[18px] w-[18px]" />
              </button>
              <button type="button" onClick={() => scrollByPage(1)} disabled={!canNext} aria-label={`Next ${ariaLabel}`} className={arrowBase}>
                <ArrowRight className="h-[18px] w-[18px]" />
              </button>
            </div>
          )}
        </div>
      )}

      <div
        ref={trackRef}
        id={trackId}
        onScroll={update}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        className={`scrollbar-none snap-x-mandatory flex gap-5 overflow-x-auto pb-3 ${trackClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
