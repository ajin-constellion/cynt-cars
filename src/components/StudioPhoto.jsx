import { useState } from 'react';

/**
 * StudioPhoto — studio/lifestyle photo that melts seamlessly into the
 * #F4F6FA studio card surface using multiply blending and a soft inset
 * edge feather. Falls back gracefully if the asset ever fails to load.
 */
export default function StudioPhoto({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  eager = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed || !src) return null;

  const hasOwnPosition = /(^|\s)(absolute|relative|fixed|sticky)(\s|$)/.test(className);

  return (
    <span className={`${hasOwnPosition ? '' : 'relative'} block overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover mix-blend-multiply transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
      {/* Feathers the photo's outer edge into the #F4F6FA card surface */}
      <span
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_10px_#F4F6FA]"
        aria-hidden="true"
      />
    </span>
  );
}
