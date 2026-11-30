import Image from "next/image";
import { projects, type Project } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionTitle } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";

function Preview({ p }: { p: Project }) {
  if (p.image) {
    return <Image src={p.image} alt={`Tela do ${p.name}`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />;
  }
  // mock de janela quando não há screenshot
  return (
    <div className="absolute inset-0 flex flex-col p-5" style={{ background: `radial-gradient(circle at 70% 20%, ${p.accent}40, transparent 60%)` }}>
      <div className="flex items-center gap-1.5">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-muted">
          {p.url ? new URL(p.url).host : `${p.slug}.app`}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center transition duration-700 group-hover:-translate-y-2">
        <p className="font-display text-4xl font-semibold tracking-tight md:text-5xl" style={{ color: p.accent }}>
          {p.name}
        </p>
        <p className="mt-2 max-w-xs text-white/70">{p.tagline}</p>
        <div className="mt-6 grid max-w-sm grid-cols-3 gap-2 opacity-60">
          {[0.9, 0.55, 0.75].map((h, i) => (
            <div key={i} className="h-16 rounded-lg border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-1/2 rounded bg-white/20" />
              <div className="mt-3 h-1.5 rounded" style={{ width: `${h * 100}%`, background: p.accent }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ p, index, featured = false }: { p: Project; index: number; featured?: boolean }) {
  const live = p.status === "No ar";
  return (
    <Reveal delay={(index % 2) * 0.1}>
      <Spotlight accent={p.accent} className="group h-full rounded-3xl border border-line bg-white/[0.02] p-3 transition hover:border-white/20">
        <article className={`flex h-full flex-col ${featured ? "lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-stretch" : ""}`}>
          <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-ink-2 ${featured ? "lg:aspect-auto lg:min-h-[420px]" : ""}`}>
            <Preview p={p} />
          </div>
          <div className="flex flex-1 flex-col p-4 md:p-6">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${live ? "border-emerald-500/30 text-emerald-400" : "border-amber-500/30 text-amber-400"}`}>
                <span className={`size-1.5 rounded-full ${live ? "bg-emerald-400" : "animate-pulse bg-amber-400"}`} />
                {p.status}
              </span>
              <span className="font-mono text-muted">{p.role}</span>
            </div>
            <h3 className="font-display text-3xl font-semibold">{p.name}</h3>
            <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full" style={{ background: p.accent }} />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
              <ul className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-brand hover:text-white"
                >
                  Visitar <Icon name="arrow" className="size-4" />
                  <span className="sr-only">{p.name} (abre em nova aba)</span>
                </a>
              )}
            </div>
          </div>
        </article>
      </Spotlight>
    </Reveal>
  );
}

export function Projects() {
  const live = projects.filter((p) => p.status === "No ar");
  const soon = projects.filter((p) => p.status !== "No ar");
  return (
    <section id="projetos" aria-labelledby="proj-titulo" className="mx-auto max-w-7xl px-6 py-28 md:py-40">
      <SectionTitle
        id="proj-titulo"
        eyebrow="Projetos"
        title={
          <>
            Produtos reais, <span className="text-gradient">usados de verdade.</span>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {live.map((p, i) => (
          <div key={p.slug} className={i === 0 ? "lg:col-span-2" : ""}>
            <ProjectCard p={p} index={i} featured={i === 0} />
          </div>
        ))}
      </div>

      <Reveal className="mt-24 mb-8">
        <h3 className="font-display text-2xl font-semibold md:text-3xl">
          Em construção <span className="font-mono text-base text-muted">— próximos lançamentos da Ninc</span>
        </h3>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {soon.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}
