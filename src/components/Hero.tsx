import { Photo } from "./Photo";
import { Split } from "./Split";
import { HeartMark, Sparkle } from "./Ornaments";
import { images, wedding } from "@/data/wedding";

export function Hero() {
  const { groom, bride, hero, date } = wedding;
  return (
    <section id="top" data-hero className="relative isolate overflow-hidden px-5 pb-20 pt-6 md:px-10 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <span
            data-fade
            className="inline-block -rotate-3 rounded-full bg-ink px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-cream"
          >
            {hero.eyebrow}
          </span>
          <span data-fade className="font-mono text-xs text-mocha">
            {date.short}
          </span>
        </div>

        <div className="relative mx-auto mt-10 w-[74%] max-w-[26rem] md:mt-8 md:w-[34%] md:max-w-[28rem]">
          <Photo
            src={images.hero}
            alt={`${groom.name} and ${bride.name}`}
            sizes="(min-width: 768px) 30vw, 74vw"
            priority
            className="aspect-[4/5] rounded-t-[999px] [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
          />

          <h1 className="pointer-events-none font-serif font-light uppercase leading-[0.78] tracking-[-0.02em] text-ink">
            <span className="sr-only">
              {groom.name} &amp; {bride.name}
            </span>
            <span
              aria-hidden="true"
              className="absolute -left-[10%] -top-[0.18em] z-10 whitespace-nowrap text-[clamp(3.25rem,17vw,7rem)] md:left-auto md:right-[86%] md:top-[6%] md:text-[clamp(4.5rem,8vw,8.5rem)]"
            >
              <Split text={groom.name} by="chars" />
              <span className="ml-[0.12em] inline-block italic text-clay">
                <Split text="&" by="chars" />
              </span>
            </span>
            <span
              aria-hidden="true"
              className="absolute -right-[10%] bottom-[-0.3em] z-10 whitespace-nowrap text-[clamp(3.25rem,17vw,7rem)] md:right-auto md:bottom-[4%] md:left-[86%] md:text-[clamp(4.5rem,8vw,8.5rem)]"
            >
              <Split text={bride.name} by="chars" />
            </span>
          </h1>

          <div
            data-pop
            data-rot="-12"
            className="absolute -left-3 bottom-[18%] z-20 grid h-[4.75rem] w-[4.75rem] -rotate-12 place-items-center rounded-full bg-clay text-center text-cream md:-left-8 md:h-24 md:w-24"
          >
            <span className="font-serif text-3xl leading-none md:text-4xl">{date.day}</span>
            <span className="-mt-3 font-mono text-[0.65rem] tracking-widest md:-mt-5 md:text-xs">{date.monthShort}</span>
          </div>
          <HeartMark
            data-pop
            data-rot="14"
            className="absolute -right-2 top-[34%] z-20 h-9 w-9 rotate-[14deg] text-clay md:-right-6 md:top-[30%] md:h-11 md:w-11"
          />
          <Sparkle className="animate-float absolute -left-6 top-[34%] h-5 w-5 text-mocha/60 md:-left-14" />
        </div>

        <div className="mx-auto mt-24 max-w-md text-center md:mt-28">
          <p data-fade className="font-serif text-3xl italic leading-snug text-ink md:text-4xl">
            {hero.tagline}
          </p>
          <p data-fade className="mt-5 font-mono text-sm text-mocha">
            {date.weekday}, {date.display}
          </p>
          <div data-fade className="mx-auto mt-10 flex flex-col items-center gap-2 text-xs text-mocha">
            <span>Scroll</span>
            <span aria-hidden="true" className="animate-cue block h-10 w-px bg-mocha" />
          </div>
        </div>
      </div>
    </section>
  );
}
