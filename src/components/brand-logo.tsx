"use client";

import { useState } from "react";

type Props = { src: string; alt: string; fallback: string; className?: string };

export function BrandLogo({ src, alt, fallback, className = "" }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={`brand-logo ${className}`}>
      {!failed ? (
        // Remote institutional/company logo with a visible text fallback if the host blocks hotlinking.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className="brand-logo-fallback" aria-label={alt}>{fallback}</span>
      )}
    </span>
  );
}
