import { skills } from "@/data/profile";
import { Reveal, SectionTitle } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";

export function Skills() {
  return (
    <section id="stack" aria-labelledby="stack-titulo" className="mx-auto max-w-7xl px-6 py-28 md:py-40">
      <SectionTitle
        id="stack-titulo"
        eyebrow="Stack"
        title={
          <>
            Ferramentas que eu uso para <span className="text-gradient">entregar.</span>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.08} className="h-full">
            <Spotlight className="h-full rounded-3xl border border-line bg-white/[0.02] p-7 transition hover:-translate-y-1 hover:border-white/20">
              <p className="font-mono text-xs text-brand">0{i + 1}</p>
              <h3 className="mt-3 mb-6 font-display text-2xl font-semibold">{g.title}</h3>
              <ul className="space-y-3">
                {g.items.map((s) => (
                  <li key={s} className="flex items-center justify-between border-b border-line pb-3 text-muted transition hover:text-white">
                    {s}
                    <span className="text-brand/60">↗</span>
                  </li>
                ))}
              </ul>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
