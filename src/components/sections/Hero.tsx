"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";

const ease = [0.22, 1, 0.36, 1] as const;
const words = profile.headline.split(" ");

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} id="inicio" className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-16">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden />
      <div className="absolute -top-40 left-1/2 -z-10 size-[600px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" aria-hidden />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ y: yText, opacity: fade }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.03] py-1.5 pr-4 pl-2 text-sm text-muted"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
            </span>
            Disponível para novos projetos
          </motion.div>

          <p className="mb-4 font-mono text-sm text-muted">
            Olá, eu sou <span className="text-white">{profile.name}</span> —{" "}
            <span className="relative mt-1 flex h-5 overflow-hidden text-brand sm:mt-0 sm:inline-flex sm:align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.roles[i]}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.4, ease }}
                >
                  {profile.roles[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>

          <h1 className="font-display text-[clamp(2.6rem,7vw,5.8rem)] leading-[0.98] font-semibold tracking-tight">
            <span className="sr-only">{profile.name}, {profile.role}. </span>
            {words.map((w, idx) => (
              <span key={idx} className="inline-block overflow-hidden pb-2 align-bottom" aria-hidden>
                <motion.span
                  className={`inline-block ${idx === words.length - 1 ? "text-brand" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + idx * 0.06, ease }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projetos"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-medium text-white shadow-[0_0_40px_-8px] shadow-brand/60 transition hover:bg-brand-soft"
            >
              Ver projetos
              <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contato"
              className="rounded-full border border-line px-7 py-4 font-medium transition hover:border-white/40 hover:bg-white/5"
            >
              Entrar em contato
            </a>
            <div className="flex gap-2">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-12 place-items-center rounded-full border border-line text-muted transition hover:-translate-y-1 hover:border-brand hover:text-white"
                >
                  <Icon name={s.icon} className="size-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yImg }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
          className="relative mx-auto aspect-square w-full max-w-[460px]"
        >
          <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-brand to-red-900" aria-hidden />
          <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 size-full text-white/40" aria-hidden>
            <defs>
              <path id="ring" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
            </defs>
            <text className="fill-current font-mono text-[8.5px] tracking-[0.42em] uppercase">
              <textPath href="#ring">full stack developer • maceió/al • ninc company • </textPath>
            </text>
          </svg>
          <div className="absolute inset-[8%] overflow-hidden rounded-full">
            <Image
              src="/images/savio.webp"
              alt="Foto de Sávio Gabriel"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 460px"
              className="translate-y-[8%] scale-[1.15] object-cover object-top drop-shadow-2xl"
            />
          </div>

          <div className="animate-float absolute top-[12%] -left-2 rounded-2xl border border-line bg-ink/80 px-4 py-3 backdrop-blur md:-left-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Sócio</p>
            <p className="font-display font-semibold">Ninc Company</p>
          </div>
          <div className="animate-float absolute -right-2 bottom-[14%] rounded-2xl border border-line bg-ink/80 px-4 py-3 backdrop-blur [animation-delay:-3s] md:-right-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">No ar</p>
            <p className="font-display font-semibold">
              Monity <span className="text-emerald-400">●</span>
            </p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#sobre"
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted md:flex"
        aria-label="Rolar para a seção Sobre"
      >
        role
        <span className="h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="block h-1/2 w-px bg-brand"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
