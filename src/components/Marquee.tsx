import { wedding } from "@/data/wedding";
import { Sparkle } from "./Ornaments";

export function Marquee() {
  const sets = Array.from({ length: 4 });
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-ink/15 bg-cream py-4 md:py-5">
      <div data-marquee-track className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
        {sets.map((_, s) =>
          wedding.marquee.map((item, i) => (
            <span key={`${s}-${i}`} className="flex items-center gap-8 font-serif text-3xl italic text-mocha md:text-5xl">
              {item}
              <Sparkle className="h-4 w-4 text-clay md:h-5 md:w-5" />
            </span>
          )),
        )}
      </div>
    </div>
  );
}
