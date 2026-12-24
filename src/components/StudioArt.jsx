import { useId } from 'react';

/* -------------------------------------------------------------------------- */
/* Studio palette — cohesive finishes on the #F4F6FA studio card background    */
/* -------------------------------------------------------------------------- */
const PALETTES = {
  blue: { top: '#8175FF', mid: '#4736FE', bottom: '#2A1BCC', dark: '#1B108F', stroke: '#2417B0' },
  white: { top: '#FFFFFF', mid: '#EEF2FA', bottom: '#C7D0E2', dark: '#98A4BC', stroke: '#AAB4C8' },
  silver: { top: '#E8ECF5', mid: '#BFC8DA', bottom: '#8794AC', dark: '#5F6B82', stroke: '#6B7690' },
  red: { top: '#FF8080', mid: '#EF4444', bottom: '#B91C1C', dark: '#7F1D1D', stroke: '#991B1B' },
  teal: { top: '#5EEAD4', mid: '#14B8A6', bottom: '#0F766E', dark: '#115E59', stroke: '#0F766E' },
  orange: { top: '#FDBA74', mid: '#F97316', bottom: '#C2410C', dark: '#9A3412', stroke: '#C2410C' },
  lime: { top: '#D9F99D', mid: '#9EF01A', bottom: '#65A30D', dark: '#3F6212', stroke: '#65A30D' },
  dark: { top: '#64748B', mid: '#334155', bottom: '#0F172A', dark: '#020617', stroke: '#1E293B' },
  violet: { top: '#C4B5FD', mid: '#8B5CF6', bottom: '#5B21B6', dark: '#4C1D95', stroke: '#6D28D9' },
};

/* -------------------------------------------------------------------------- */
/* Side-profile vehicle bodies (viewBox 0 0 320 160)                          */
/* -------------------------------------------------------------------------- */
const CAR_BODIES = {
  sedan: {
    body: 'M28 104 C28 92 36 82 52 78 L82 72 L108 42 C112 36 120 32 130 32 L188 32 C200 32 208 36 214 44 L232 68 L278 78 C292 81 300 90 300 102 L300 108 C300 112 297 114 293 114 L262 114 C260 92 248 80 230 80 C212 80 200 92 198 114 L132 114 C130 92 118 80 100 80 C82 80 70 92 68 114 L34 114 C29 114 26 110 28 104 Z',
    windows: [
      'M108 66 L128 39 C131 35 136 33 142 33 L158 33 L158 66 Z',
      'M166 33 L188 33 C194 33 200 36 204 41 L222 66 L166 66 Z',
    ],
    highlight: 'M54 77 L82 71 L108 41 C112 35 120 32 130 32 L188 32 C200 32 208 36 214 44 L231 67',
    headlight: [277, 84],
    taillight: [33, 84],
    door: 'M164 68 C164 82 162 96 158 108',
  },
  hatch: {
    body: 'M30 104 C30 92 38 82 54 78 L68 72 L86 40 C90 34 98 30 108 30 L186 30 C198 30 206 34 212 42 L232 68 L278 78 C292 81 300 90 300 102 L300 108 C300 112 297 114 293 114 L262 114 C260 92 248 80 230 80 C212 80 200 92 198 114 L132 114 C130 92 118 80 100 80 C82 80 70 92 68 114 L36 114 C32 114 29 110 30 104 Z',
    windows: [
      'M84 66 L100 38 C103 34 108 32 114 32 L158 32 L158 66 Z',
      'M166 32 L186 32 C192 32 198 35 202 40 L220 66 L166 66 Z',
    ],
    highlight: 'M56 77 L68 71 L86 39 C90 33 98 30 108 30 L186 30 C198 30 206 34 212 42 L231 67',
    headlight: [277, 84],
    taillight: [35, 84],
    door: 'M164 68 C164 82 162 96 158 108',
  },
  suv: {
    body: 'M26 102 C26 90 34 80 50 76 L62 44 C66 32 76 25 90 23 L98 15 C102 12 108 11 114 11 L194 11 C206 11 215 15 221 23 L238 56 L282 66 C295 70 302 82 302 94 L302 108 C302 112 299 114 295 114 L264 114 C262 92 250 80 232 80 C214 80 202 92 200 114 L132 114 C130 92 118 80 100 80 C82 80 70 92 68 114 L36 114 C30 114 26 108 26 102 Z',
    windows: [
      'M80 64 L90 28 C93 21 100 16 108 16 L158 16 L158 64 Z',
      'M166 16 L192 16 C200 16 208 20 212 27 L228 64 L166 64 Z',
    ],
    highlight: 'M51 75 L62 44 C66 32 76 25 90 23 L98 15 C102 12 108 11 114 11 L194 11 C206 11 215 15 221 23 L237 55',
    headlight: [280, 78],
    taillight: [31, 80],
    door: 'M164 68 L164 108',
  },
  coupe: {
    body: 'M28 104 C28 92 36 82 52 78 L78 70 L104 38 C112 28 124 22 138 22 L178 22 C194 22 206 28 218 42 L242 68 L280 78 C294 81 301 90 301 102 L301 108 C301 112 298 114 294 114 L262 114 C260 92 248 80 230 80 C212 80 200 92 198 114 L132 114 C130 92 118 80 100 80 C82 80 70 92 68 114 L34 114 C29 114 26 110 28 104 Z',
    windows: [
      'M106 66 L126 35 C130 29 138 25 146 25 L158 25 L158 66 Z',
      'M166 25 L178 25 C190 25 198 30 206 40 L224 66 L166 66 Z',
    ],
    highlight: 'M54 77 L78 69 L104 37 C112 27 124 22 138 22 L178 22 C194 22 206 28 218 42 L241 67',
    headlight: [278, 84],
    taillight: [33, 84],
    door: 'M164 68 C164 82 162 96 158 108',
  },
};

function WheelArt({ cx, cy, r, rimId }) {
  const spokes = [0, 60, 120, 180, 240, 300];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#111827" />
      <circle cx={cx} cy={cy} r={r - 3.5} fill="#1F2937" />
      <circle cx={cx} cy={cy} r={r * 0.58} fill={`url(#${rimId})`} stroke="#64748B" strokeWidth="0.8" />
      <circle cx={cx} cy={cy} r={r * 0.2} fill="#475569" />
      {spokes.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={cx}
            y1={cy}
            x2={cx + Math.cos(rad) * r * 0.5}
            y2={cy + Math.sin(rad) * r * 0.5}
            stroke="#F1F5F9"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
        );
      })}
    </g>
  );
}

export function StudioCar({
  body = 'sedan',
  palette = 'blue',
  label = 'Studio vehicle illustration',
  className = '',
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = PALETTES[palette] ?? PALETTES.blue;
  const bodyGrad = `car-body-${uid}`;
  const glassGrad = `car-glass-${uid}`;
  const shadowGrad = `car-shadow-${uid}`;
  const rimGrad = `car-rim-${uid}`;

  const defs = (
    <defs>
      <linearGradient id={bodyGrad} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={p.top} />
        <stop offset="52%" stopColor={p.mid} />
        <stop offset="100%" stopColor={p.bottom} />
      </linearGradient>
      <linearGradient id={glassGrad} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F8FBFF" />
        <stop offset="55%" stopColor="#BFD0EA" />
        <stop offset="100%" stopColor="#8199BF" />
      </linearGradient>
      <radialGradient id={shadowGrad} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#0D0A3A" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#0D0A3A" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={rimGrad} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="100%" stopColor="#94A3B8" />
      </linearGradient>
    </defs>
  );

  if (body === 'bike') {
    return (
      <svg viewBox="0 0 320 160" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet" className={className}>
        {defs}
        <ellipse cx="160" cy="141" rx="120" ry="10" fill={`url(#${shadowGrad})`} />
        {/* Swingarm + frame */}
        <path d="M72 114 L134 104" stroke="#111827" strokeWidth="9" strokeLinecap="round" />
        <path d="M134 98 L182 78" stroke="#111827" strokeWidth="8" strokeLinecap="round" />
        {/* Front fork */}
        <path d="M236 114 L204 68" stroke="#111827" strokeWidth="8" strokeLinecap="round" />
        <path d="M230 114 L200 70" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        {/* Exhaust */}
        <path d="M150 112 L104 118" stroke="#64748B" strokeWidth="9" strokeLinecap="round" />
        {/* Tail + seat + tank */}
        <path d="M62 84 C76 66 102 62 122 70 L118 86 L70 98 Z" fill={`url(#${bodyGrad})`} stroke={p.stroke} strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M96 70 C112 62 142 62 162 68 L158 82 L104 84 Z" fill="#0F172A" />
        <path d="M150 74 C154 56 172 46 192 50 L210 62 L196 82 L152 88 Z" fill={`url(#${bodyGrad})`} stroke={p.stroke} strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M160 58 C168 52 180 50 190 52" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        {/* Engine */}
        <rect x="124" y="86" width="56" height="36" rx="11" fill="#1F2937" />
        <rect x="132" y="93" width="36" height="19" rx="5" fill="#475569" />
        {/* Handlebar + headlight */}
        <path d="M204 66 L218 56" stroke="#111827" strokeWidth="5" strokeLinecap="round" />
        <circle cx="199" cy="63" r="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
        <WheelArt cx={72} cy={114} r={26} rimId={rimGrad} />
        <WheelArt cx={238} cy={114} r={26} rimId={rimGrad} />
      </svg>
    );
  }

  const cfg = CAR_BODIES[body] ?? CAR_BODIES.sedan;

  return (
    <svg viewBox="0 0 320 160" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet" className={className}>
      {defs}
      <ellipse cx="164" cy="141" rx="136" ry="11" fill={`url(#${shadowGrad})`} />
      <path d={cfg.body} fill={`url(#${bodyGrad})`} stroke={p.stroke} strokeOpacity="0.4" strokeWidth="1.2" strokeLinejoin="round" />
      {cfg.windows.map((d, i) => (
        <path key={i} d={d} fill={`url(#${glassGrad})`} stroke={p.dark} strokeOpacity="0.35" strokeWidth="1" />
      ))}
      <path d={cfg.highlight} fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      {cfg.door && (
        <path d={cfg.door} fill="none" stroke={p.dark} strokeOpacity="0.16" strokeWidth="1.2" />
      )}
      <rect x={cfg.headlight[0]} y={cfg.headlight[1]} width="16" height="8" rx="4" fill="#FFF8DC" stroke="#FDE68A" strokeWidth="1" />
      <rect x={cfg.taillight[0]} y={cfg.taillight[1]} width="10" height="9" rx="3" fill="#EF4444" opacity="0.9" />
      <WheelArt cx={100} cy={112} r={24} rimId={rimGrad} />
      <WheelArt cx={230} cy={112} r={24} rimId={rimGrad} />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 3D-style service icon badges                                                */
/* -------------------------------------------------------------------------- */
const BADGE_THEMES = {
  blue: {
    grad: 'from-[#8175FF] via-[#4736FE] to-[#2A1BCC]',
    shadow: 'shadow-[0_14px_24px_-10px_rgba(71,54,254,0.7)]',
  },
  emerald: {
    grad: 'from-[#6EE7B7] via-[#10B981] to-[#047857]',
    shadow: 'shadow-[0_14px_24px_-10px_rgba(16,185,129,0.65)]',
  },
  amber: {
    grad: 'from-[#FDE68A] via-[#F59E0B] to-[#B45309]',
    shadow: 'shadow-[0_14px_24px_-10px_rgba(245,158,11,0.65)]',
  },
  violet: {
    grad: 'from-[#C4B5FD] via-[#8B5CF6] to-[#5B21B6]',
    shadow: 'shadow-[0_14px_24px_-10px_rgba(139,92,246,0.65)]',
  },
  rose: {
    grad: 'from-[#FDA4AF] via-[#F43F5E] to-[#9F1239]',
    shadow: 'shadow-[0_14px_24px_-10px_rgba(244,63,94,0.6)]',
  },
  cyan: {
    grad: 'from-[#67E8F9] via-[#06B6D4] to-[#0E7490]',
    shadow: 'shadow-[0_14px_24px_-10px_rgba(6,182,212,0.6)]',
  },
  orange: {
    grad: 'from-[#FDBA74] via-[#F97316] to-[#C2410C]',
    shadow: 'shadow-[0_14px_24px_-10px_rgba(249,115,22,0.6)]',
  },
};

const BADGE_SIZES = {
  sm: { box: 'h-11 w-11 rounded-2xl', icon: 'h-5 w-5' },
  md: { box: 'h-16 w-16 rounded-[20px]', icon: 'h-7 w-7' },
  lg: { box: 'h-[72px] w-[72px] rounded-[22px]', icon: 'h-8 w-8' },
};

export function ServiceBadge({
  icon: Icon,
  theme = 'blue',
  size = 'md',
  className = '',
  iconClassName = '',
}) {
  const t = BADGE_THEMES[theme] ?? BADGE_THEMES.blue;
  const s = BADGE_SIZES[size] ?? BADGE_SIZES.md;
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <span className="pointer-events-none absolute -bottom-1 h-4 w-[78%] rounded-full bg-slate-900/15 blur-md" aria-hidden="true" />
      <span
        className={`relative inline-flex ${s.box} items-center justify-center bg-gradient-to-br ${t.grad} ${t.shadow} ring-1 ring-white/50`}
      >
        <span
          className="pointer-events-none absolute inset-x-2 top-1 h-1/3 rounded-full bg-white/30 blur-[3px]"
          aria-hidden="true"
        />
        <Icon
          className={`relative ${s.icon} text-white drop-shadow-[0_2px_2px_rgba(13,10,58,0.22)] ${iconClassName}`}
          strokeWidth={2.1}
        />
      </span>
    </span>
  );
}
