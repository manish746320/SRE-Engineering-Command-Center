"use client";

import { useEffect, useState } from "react";
import styles from "./experience-tenure.module.css";

type ExperienceTenureProps = {
  /** Start month in YYYY-MM format; the day is intentionally not assumed. */
  start: string;
  /** Use inherited typography when rendering inside a large achievement metric. */
  variant?: "pill" | "inherit";
};

function formatTenure(start: string, now: Date): string {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(start);
  if (!match) return "Duration unavailable";

  const startYear = Number(match[1]);
  const startMonth = Number(match[2]) - 1;
  const totalMonths = Math.max(
    0,
    (now.getFullYear() - startYear) * 12 + now.getMonth() - startMonth,
  );

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];

  if (years > 0) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "month" : "months"}`);

  return parts.length > 0 ? parts.join(" ") : "Less than a month";
}

export function ExperienceTenure({ start, variant = "pill" }: ExperienceTenureProps) {
  // This fallback matches the current month (December 2026) and avoids a blank
  // pill before hydration. The client refreshes it from the browser's calendar.
  const [tenure, setTenure] = useState("2 years 8 months");

  useEffect(() => {
    const refresh = () => setTenure(formatTenure(start, new Date()));
    const timer = window.setTimeout(refresh, 0);
    const handleVisibility = () => {
      if (document.visibilityState === "visible") refresh();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [start]);

  return (
    <span
      className={variant === "inherit" ? styles.inherit : styles.pill}
      aria-label={`${tenure} of experience`}
      title="Calculated from the employment start month through the current calendar month."
    >
      {tenure}
    </span>
  );
}
