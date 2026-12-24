import { useEffect, useState } from 'react';

/**
 * SafeImage — <img> with a graceful gradient fallback so a broken
 * image icon never appears if a remote Unsplash asset fails to load.
 * The fallback gradient also doubles as a placeholder while loading.
 */
export default function SafeImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  fallback = 'linear-gradient(135deg, #4736FE 0%, #2417B0 60%, #0D0A3A 100%)',
  eager = false,
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Reset loading state whenever the image source changes.
  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  // Respect a positioning class passed in (e.g. "absolute inset-0") instead of
  // forcing `relative`, which would otherwise win the CSS cascade.
  const hasOwnPosition = /(^|\s)(absolute|relative|fixed|sticky)(\s|$)/.test(className);
  const wrapperClass = `${hasOwnPosition ? '' : 'relative'} overflow-hidden ${className}`.trim();

  if (failed || !src) {
    return (
      <div className={wrapperClass} style={{ background: fallback }} role="img" aria-label={alt}>
        <span className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 120 48" className="w-2/5 max-w-[180px] opacity-40" aria-hidden="true">
            <path
              d="M8 34c2-9 7-14 16-15l9-9c3-3 7-4 11-4h24c4 0 8 2 10 5l7 9c8 1 13 6 14 14l1 6H6l2-6z"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="36" r="7" fill="none" stroke="#fff" strokeWidth="3" />
            <circle cx="86" cy="36" r="7" fill="none" stroke="#fff" strokeWidth="3" />
          </svg>
        </span>
      </div>
    );
  }

  return (
    <div className={wrapperClass} style={{ background: fallback }}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        onError={() => setFailed(true)}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
