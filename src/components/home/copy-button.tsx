"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked (e.g. insecure context): the address is still selectable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="label inline-flex items-center gap-1.5 border border-rule px-2.5 py-1.5 text-muted transition-colors hover:border-ink hover:text-ink"
    >
      {copied ? (
        <Check aria-hidden className="size-3.5 text-accent" strokeWidth={1.75} />
      ) : (
        <Copy aria-hidden className="size-3.5" strokeWidth={1.5} />
      )}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
