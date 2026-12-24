/**
 * CyntLogo — crisp SVG emblem + wordmark for Cynt Cars.
 * variant: "white" (for brand-blue / dark surfaces) | "brand" (for light surfaces)
 */
export default function CyntLogo({ variant = 'white', className = '', compact = false }) {
  const isWhite = variant === 'white';
  const emblemBg = isWhite ? '#FFFFFF' : '#4736FE';
  const emblemMark = isWhite ? '#4736FE' : '#FFFFFF';
  const wordColor = isWhite ? '#FFFFFF' : '#4736FE';
  const accent = '#9EF01A';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Cynt Cars">
      <svg
        viewBox="0 0 48 48"
        className={compact ? 'h-8 w-8 shrink-0' : 'h-10 w-10 shrink-0'}
        role="img"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="13" fill={emblemBg} />
        {/* C-shaped speed arc */}
        <path
          d="M33.6 14.2c-2.3-2.1-5.4-3.4-8.8-3.4C16.3 10.8 10 16.4 10 24s6.3 13.2 14.8 13.2c3.4 0 6.5-1.3 8.8-3.4l-4.6-4.8c-1.1.9-2.5 1.4-4.2 1.4-3.6 0-6.4-2.6-6.4-6.4s2.8-6.4 6.4-6.4c1.7 0 3.1.5 4.2 1.4l4.6-4.8z"
          fill={emblemMark}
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
          Cynt
          <span className="ml-1 font-medium opacity-90">Cars</span>
          <span className="ml-[3px] inline-block h-[7px] w-[7px] rounded-full align-baseline" style={{ background: accent }} />
        </span>
      )}
    </span>
  );
}
