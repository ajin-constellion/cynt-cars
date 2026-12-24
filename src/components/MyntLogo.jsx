/**
 * MyntLogo — crisp SVG emblem + wordmark for Mynt Cars.
 * variant: "white" (for brand-blue / dark surfaces) | "brand" (for light surfaces)
 */
export default function MyntLogo({ variant = 'white', className = '', compact = false }) {
  const isWhite = variant === 'white';
  const emblemBg = isWhite ? '#FFFFFF' : '#4736FE';
  const emblemMark = isWhite ? '#4736FE' : '#FFFFFF';
  const wordColor = isWhite ? '#FFFFFF' : '#4736FE';
  const accent = '#9EF01A';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Mynt Cars">
      <svg
        viewBox="0 0 48 48"
        className={compact ? 'h-8 w-8 shrink-0' : 'h-10 w-10 shrink-0'}
        role="img"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="13" fill={emblemBg} />
        {/* M-shaped speed mark */}
        <path
          d="M12.5 34V15l10.5 11.5L33.5 15v19"
          fill="none"
          stroke={emblemMark}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* lime speed dot + motion ticks */}
        <circle cx="37.4" cy="13.4" r="3.6" fill={accent} />
        <rect x="32.5" y="31.8" width="11" height="2.8" rx="1.4" fill={accent} />
        <rect x="28.5" y="37" width="9" height="2.8" rx="1.4" fill={accent} opacity="0.55" />
      </svg>

      {!compact && (
        <span
          className="font-display text-[30px] font-bold leading-none tracking-[-0.02em]"
          style={{ color: wordColor }}
        >
          Mynt
          <span className="ml-1 font-medium opacity-90">Cars</span>
          <span className="ml-[3px] inline-block h-[7px] w-[7px] rounded-full align-baseline" style={{ background: accent }} />
        </span>
      )}
    </span>
  );
}
