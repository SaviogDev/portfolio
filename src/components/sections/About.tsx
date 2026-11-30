import Image from "next/image";
import { profile } from "@/data/profile";
import { Counter } from "@/components/ui/Counter";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionTitle } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="mx-auto max-w-7xl px-6 py-28 md:py-40">
      <SectionTitle
        id="sobre-titulo"
        eyebrow="Sobre mim"
        title={
          <>
            Do primeiro <span className="text-brand">&lt;h1&gt;</span> aos 18 a sócio de uma empresa de software aos 21.
          </>
        }
      />

      <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="relative">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-[radial-gradient(circle_at_50%_75%,rgb(255_45_45/0.35),transparent_65%)]">
            <Image
              src="/images/savio.webp"
              alt="Sávio Gabriel"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-contain object-bottom grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-2xl border border-line bg-ink/80 px-4 py-3 text-sm backdrop-blur">
              <Icon name="pin" className="size-4 text-brand" />
              {profile.location}, Brasil
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col justify-between gap-12">
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className={i === 0 ? "text-xl text-white md:text-2xl" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
            {profile.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="bg-ink p-6">
                <dd className="font-display text-4xl font-semibold text-white md:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-2 text-sm text-muted">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
