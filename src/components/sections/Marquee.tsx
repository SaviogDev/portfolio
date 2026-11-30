import { marquee } from "@/data/profile";

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden py-6" aria-hidden>
    <div className="relative -mx-[5%] -rotate-1 border-y border-line bg-brand py-5">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold whitespace-nowrap text-white md:text-4xl">
            {t}
            <span className="text-black/40">✦</span>
          </span>
        ))}
      </div>
    </div>
    </div>
  );
}
