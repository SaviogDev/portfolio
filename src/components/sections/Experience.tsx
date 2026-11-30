import { experience } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionTitle } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experiencia" aria-labelledby="exp-titulo" className="mx-auto max-w-7xl px-6 py-28 md:py-40">
      <SectionTitle
        id="exp-titulo"
        eyebrow="Trajetória"
        title={
          <>
            Onde eu <span className="text-gradient">construo</span> hoje.
          </>
        }
      />

      <ol className="relative border-l border-line">
        {experience.map((e, i) => {
          const external = e.url?.startsWith("http");
          return (
            <li key={e.company} className="group relative pb-14 pl-8 last:pb-0 md:pl-14">
              <span className="absolute top-2 -left-[7px] size-3.5 rounded-full border-2 border-ink bg-line transition group-hover:bg-brand group-first:bg-brand" />
              <Reveal delay={i * 0.05} className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-10">
                <p className="font-mono text-sm text-muted">{e.period}</p>
                <div>
                  <h3 className="font-display text-2xl font-semibold md:text-3xl">
                    {e.url ? (
                      <a
                        href={e.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-2 transition hover:text-brand"
                      >
                        {e.company}
                        <Icon name="arrow" className="size-5 opacity-0 transition group-hover:opacity-100" />
                      </a>
                    ) : (
                      e.company
                    )}
                  </h3>
                  <p className="mt-1 text-brand">{e.role}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{e.description}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
