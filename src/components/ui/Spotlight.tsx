"use client";

import type { CSSProperties, ReactNode } from "react";

export function Spotlight({ children, className = "", accent }: { children: ReactNode; className?: string; accent?: string }) {
  return (
    <div
      className={`spotlight ${className}`}
      style={{ "--accent": accent } as CSSProperties}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
