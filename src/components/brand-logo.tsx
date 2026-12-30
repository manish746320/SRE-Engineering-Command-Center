"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  fallback: string;
  className?: string;
};

export function BrandLogo({ src, alt, fallback, className = "" }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`brand-logo ${className}`.trim()}
      role="img"
      aria-label={alt}
    >
      {!failed ? (
        // Remote brand asset; the accessible label remains on the wrapper.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="brand-logo-fallback" aria-hidden="true">
          {fallback}
        </span>
      )}
    </span>
  );
}
