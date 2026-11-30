"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// Tela de carregamento: aparece na primeira visita da sessão e some quando a página carrega.
export function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    // visita repetida: o script inline do layout já escondeu via classe .intro-seen
    if (document.documentElement.classList.contains("intro-seen")) return;
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const MIN = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / MIN);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () =>
      setTimeout(() => {
        sessionStorage.setItem("seen-intro", "1");
        document.documentElement.style.overflow = "";
        setShow(false);
      }, Math.max(0, MIN + 200 - (performance.now() - start)));

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          data-preloader
          aria-label="Carregando"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 md:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex justify-between font-mono text-xs uppercase tracking-[0.3em] text-muted">
            <span>Sávio Gabriel</span>
            <span>Portfólio © v2</span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-semibold tracking-tight md:text-8xl"
            >
              <span className="text-brand">&lt;/&gt;</span> construindo<span className="animate-pulse">_</span>
            </motion.p>
          </div>

          <div>
            <div className="mb-3 h-px w-full bg-line">
              <div className="h-px bg-brand transition-[width] duration-100" style={{ width: `${count}%` }} />
            </div>
            <p className="text-right font-display text-6xl font-semibold tabular-nums md:text-9xl">
              {count}
              <span className="text-brand">%</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
