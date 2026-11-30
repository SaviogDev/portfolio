import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted md:flex-row">
        <p>
          © {profile.name}. Feito com Next.js, Tailwind e muito café em Maceió.
        </p>
        <div className="flex items-center gap-6">
          <a href="/v1/index.html" className="transition hover:text-white">
            Ver meu primeiro site (v1) ↗
          </a>
          <a href="#inicio" className="transition hover:text-white">
            Voltar ao topo ↑
          </a>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none -mb-[0.2em] overflow-hidden text-center font-display text-[19vw] leading-none font-bold tracking-tighter text-white/[0.03] select-none">
        SÁVIO
      </p>
    </footer>
  );
}
