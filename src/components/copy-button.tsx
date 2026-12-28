"use client";

import { useState } from "react";

type Props = { value: string; label?: string };

export function CopyButton({ value, label = "Copy" }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return <button className="copy-button" type="button" onClick={copyValue}>{copied ? "Copied" : label}</button>;
}
