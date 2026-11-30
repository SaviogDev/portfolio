"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ eyebrow, title, id }: { eyebrow: string; title: ReactNode; id?: string }) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-brand">
        <span aria-hidden>{"// "}</span>
        {eyebrow}
      </p>
      <h2 id={id} className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
