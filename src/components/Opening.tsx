import { Photo } from "./Photo";
import { Squiggle } from "./Ornaments";
import { images, wedding } from "@/data/wedding";

export function Opening() {
  const { verse } = wedding;
  return (
    <section id="opening" className="relative px-5 py-24 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-12 md:items-center md:gap-x-12">
        <div className="md:col-span-5">
          <div data-tilt data-rot="-2" style={{ transform: "rotate(-2deg)" }} className="mx-auto max-w-sm md:mx-0">
            <div className="bg-cream p-2 shadow-[0_18px_40px_-24px_rgba(48,43,41,0.45)] ring-1 ring-ink/10 md:p-3">
              <Photo
                src={images.opening}
                alt="A rainy afternoon under one umbrella"
                sizes="(min-width: 768px) 30vw, 80vw"
                parallax
                className="aspect-[4/5]"
              />
            </div>
          </div>
        </div>

        <figure className="md:col-span-7">
          <p
            data-fade
            lang="ar"
            dir="rtl"
            className="font-arabic text-3xl leading-[2.1] text-ink md:text-[2.6rem] md:leading-[2.2]"
          >
            {verse.arabic}
          </p>
          <Squiggle data-fade className="mt-6 h-3 w-28 text-clay" />
          <blockquote data-fade className="mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-mocha md:text-3xl md:leading-relaxed">
            “{verse.translation}”
          </blockquote>
          <figcaption data-fade className="mt-6 font-mono text-sm text-clay">
            {verse.source}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
