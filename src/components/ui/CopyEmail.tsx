"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 font-medium transition hover:border-white/40 hover:bg-white/5"
    >
      <Icon name={copied ? "check" : "copy"} className="size-4" />
      <span aria-live="polite">{copied ? "Copiado!" : "Copiar e-mail"}</span>
    </button>
  );
}
