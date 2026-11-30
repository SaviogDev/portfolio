import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden px-6 text-center">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden />
      <div className="absolute top-1/2 left-1/2 -z-10 size-[500px] -translate-1/2 rounded-full bg-brand/20 blur-[140px]" aria-hidden />
      <div>
        <p className="font-mono text-sm text-brand">
          <span className="text-muted">$</span> GET {"/"}?? → <span className="animate-pulse">404</span>
        </p>
        <h1 className="mt-4 font-display text-[clamp(7rem,28vw,16rem)] leading-none font-bold tracking-tighter">
          4<span className="inline-block animate-float text-brand">0</span>4
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">
          Essa rota não compila. A página que você procura foi movida, removida ou nunca existiu.
        </p>
        <pre className="mx-auto mt-8 w-fit rounded-xl border border-line bg-white/[0.03] px-5 py-3 text-left font-mono text-xs text-muted">
          <code>
            <span className="text-brand">if</span> (!page) {"{"} <span className="text-white">return</span> home(); {"}"}
          </code>
        </pre>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-medium text-white transition hover:bg-brand-soft"
        >
          ← Voltar para o início
        </Link>
      </div>
    </main>
  );
}
