import { profile } from "@/data/profile";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="relative overflow-hidden px-6 py-28 md:py-40">
      <div className="absolute bottom-0 left-1/2 -z-10 size-[700px] -translate-x-1/2 translate-y-1/2 rounded-full bg-brand/25 blur-[160px]" aria-hidden />
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-brand">{"// "}Contato</p>
          <h2 id="contato-titulo" className="font-display text-[clamp(2.8rem,9vw,7.5rem)] leading-[0.95] font-semibold tracking-tight">
            Tem um projeto em <span className="text-gradient">mente?</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg text-muted">
            Sistemas, SaaS, ERPs, sites que convertem ou aquela ideia que ainda está no papel. Me chama e vamos tirar do papel.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}?subject=Ol%C3%A1%20S%C3%A1vio!`}
            className="group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-lg font-medium text-white shadow-[0_0_60px_-10px] shadow-brand transition hover:scale-[1.03] hover:bg-brand-soft"
          >
            <Icon name="mail" className="size-5" />
            {profile.email}
          </a>
          <CopyEmail email={profile.email} />
        </Reveal>

        <Reveal delay={0.25} className="mt-12 flex justify-center gap-3">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-muted transition hover:-translate-y-1 hover:border-brand hover:text-white"
            >
              <Icon name={s.icon} className="size-4" />
              <span className="hidden sm:inline">{s.label}</span>
              <span className="sr-only sm:hidden">{s.label}</span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
