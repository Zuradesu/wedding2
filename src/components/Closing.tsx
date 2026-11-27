import { Photo } from "./Photo";
import { Split } from "./Split";
import { HeartMark } from "./Ornaments";
import { images, wedding } from "@/data/wedding";

export function Closing() {
  const { closing, groom, bride, date } = wedding;
  return (
    <section id="closing" className="relative overflow-hidden bg-ink text-cream">
      <div className="relative">
        <Photo
          src={images.closing}
          alt="The couple walking into the sunset"
          sizes="100vw"
          parallax
          className="aspect-[4/5] w-full bg-ink md:aspect-[21/9]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent"
        />
      </div>

      <div className="relative mx-auto -mt-20 max-w-6xl px-5 pb-12 md:-mt-32 md:px-10 md:pb-16">
        <h2 data-words className="font-serif text-[clamp(3.5rem,13vw,9rem)] font-light leading-[0.9]">
          <Split text={closing.title} />
        </h2>
        <p data-fade className="mt-6 max-w-md font-serif text-xl leading-relaxed text-cream/90 md:text-2xl">
          {closing.message}
        </p>
        <p data-fade className="mt-10 font-serif text-4xl font-light md:text-6xl">
          {groom.name} &amp; {bride.name}
        </p>

        <div className="mt-14 flex items-center justify-between gap-4 border-t border-cream/25 pt-5 text-sm text-cream/80">
          <span className="font-mono uppercase">{date.display}</span>
          <HeartMark className="h-4 w-4 text-clay" />
        </div>
      </div>
    </section>
  );
}
