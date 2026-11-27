import { Photo } from "./Photo";
import { Split } from "./Split";
import { images, wedding } from "@/data/wedding";

export function Couple() {
  const { couple, groom, bride } = wedding;
  const people = [
    { who: groom, src: images.groom, offset: "", align: "md:justify-self-end" },
    { who: bride, src: images.bride, offset: "mt-16 md:mt-32", align: "md:justify-self-start" },
  ];

  return (
    <section id="couple" className="px-5 pb-24 pt-8 md:px-10 md:pb-40 md:pt-12">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 data-words className="font-serif text-[clamp(3rem,9vw,6.25rem)] font-light leading-[0.95]">
            <Split text={couple.title} />
          </h2>
          <p data-fade className="mt-8 font-serif text-2xl italic text-clay md:text-3xl">
            {couple.salam}
          </p>
          <p data-fade className="mx-auto mt-5 max-w-lg leading-relaxed text-ink/80">
            {couple.intro}
          </p>
        </div>

        <div className="relative mt-20 grid grid-cols-2 gap-5 md:mt-28 md:gap-16">
          {people.map(({ who, src, offset, align }) => (
            <article key={who.name} className={`${offset} ${align} md:max-w-sm`}>
              <Photo
                src={src}
                alt={who.name}
                sizes="(min-width: 768px) 28vw, 46vw"
                className="aspect-[4/5] rounded-t-[999px]"
              />
              <div data-fade className="mt-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay">{who.label}</p>
                <h3 className="mt-2 font-serif text-4xl font-light leading-none md:text-6xl">{who.name}</h3>
                <p className="mt-3 text-xs text-mocha md:text-sm">{who.relation}</p>
                <p className="text-xs leading-relaxed md:text-sm">{who.parents}</p>
              </div>
            </article>
          ))}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[30%] -translate-x-1/2 font-serif text-6xl italic text-clay md:top-[34%] md:text-8xl"
          >
            &amp;
          </span>
        </div>

        <p data-fade className="mx-auto mt-20 max-w-md text-center font-serif text-xl italic text-mocha md:mt-28 md:text-2xl">
          {couple.blessing}
        </p>
      </div>
    </section>
  );
}
