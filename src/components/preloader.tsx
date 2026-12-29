"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("sre-portfolio-intro-seen") === "1") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    } catch {
      // If browser storage or media preferences are unavailable, skip the intro.
      return;
    }

    let hideTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      setVisible(true);
      hideTimer = window.setTimeout(() => {
        setVisible(false);
        try {
          window.sessionStorage.setItem("sre-portfolio-intro-seen", "1");
        } catch {
          // The animation can finish even when session storage is disabled.
        }
      }, 900);
    }, 0);

    return () => {
      window.clearTimeout(showTimer);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="preloader" role="status" aria-label="Loading portfolio">
      <div className="preloader-mark" aria-hidden="true">
        <svg viewBox="0 0 150 112" fill="none">
          <path className="network-path" d="M75 18 35 43v38l40 22 40-22V43L75 18Z" />
          <path className="network-path" d="m35 43 40 23 40-23M75 66v37M75 18v48" />
          <circle className="network-node node-a" cx="75" cy="18" r="6" />
          <circle className="network-node node-b" cx="35" cy="43" r="6" />
          <circle className="network-node node-c" cx="115" cy="43" r="6" />
          <circle className="network-node node-d" cx="75" cy="66" r="6" />
          <circle className="network-node node-e" cx="35" cy="81" r="6" />
          <circle className="network-node node-f" cx="115" cy="81" r="6" />
          <circle className="network-node node-g" cx="75" cy="103" r="6" />
        </svg>
      </div>
      <div className="preloader-name">MANISH <strong>CHOUDHARY</strong></div>
      <div className="preloader-role">SITE RELIABILITY ENGINEER</div>
      <div className="preloader-progress"><span /></div>
    </div>
  );
}
