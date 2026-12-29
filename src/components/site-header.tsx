"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigation, profile } from "@/lib/site-data";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="Manish Choudhary home" onClick={() => setMenuOpen(false)}>
          <span className="wordmark-name">Manish <strong>Choudhary</strong></span>
          <span className="wordmark-role">SITE RELIABILITY ENGINEER</span>
        </Link>

        <button
          className="mobile-menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <nav id="main-navigation" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "active" : ""}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <ThemeToggle />
          <Link className="nav-resume-mobile" href="/resume" onClick={() => setMenuOpen(false)}>View resume ↗</Link>
        </nav>

        <Link className="header-cta" href="/resume">Resume <span>↗</span></Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="wordmark footer-wordmark" href="/">
          <span className="wordmark-name">Manish <strong>Choudhary</strong></span>
          <span className="wordmark-role">SITE RELIABILITY ENGINEER</span>
        </Link>
        <p>Building reliable systems through automation, observability and thoughtful operations.</p>
        <div className="footer-links">
          <Link href="/command-center">SRE Operations Lab</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/education">Education</Link>
          <Link href="/certifications">Certifications</Link>
          <Link href="/achievements">Achievements</Link>
          <Link href="/contact">Contact</Link>
          <Link href={profile.resume}>Resume PDF</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Manish Choudhary</span>
        <span>Designed for reliability · Built for free-tier hosting</span>
        <a href="#top" className="back-to-top" aria-label="Back to top">↑</a>
      </div>
    </footer>
  );
}
