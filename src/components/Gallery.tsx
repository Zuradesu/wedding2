import { Photo } from "./Photo";
import { Split } from "./Split";
import { images, wedding } from "@/data/wedding";

/** Per-photo layout. Mobile: 2 columns. Desktop: 12-column editorial scatter. */
const layout = [
  "col-span-1 aspect-[3/4] md:col-span-4 md:col-start-1",
  "col-span-1 mt-10 aspect-[3/4] md:col-span-3 md:col-start-6 md:mt-28 md:aspect-square",
  "col-span-2 aspect-[16/10] md:col-span-4 md:col-start-9 md:mt-8 md:aspect-[3/4]",
  "col-span-1 aspect-square md:col-span-3 md:col-start-2 md:-mt-6 md:aspect-[4/5]",
  "col-span-1 mt-8 aspect-[3/4] md:col-span-5 md:col-start-6 md:mt-12 md:aspect-[4/3]",
  "col-span-2 aspect-[4/3] md:col-span-3 md:col-start-11 md:mt-24 md:aspect-[3/4]",
  "col-span-1 aspect-[3/4] md:col-span-4 md:col-start-2 md:mt-2",
  "col-span-1 mt-8 aspect-square md:col-span-4 md:col-start-7 md:-mt-4",
];

export function Gallery() {
  return (
    <section id="gallery" className="px-5 py-24 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="md:ml-[8%]">
          <p data-fade className="font-mono text-xs uppercase tracking-[0.18em] text-clay">
            {wedding.gallery.eyebrow}
          </p>
          <h2 data-words className="mt-3 font-serif text-[clamp(3rem,9vw,6.25rem)] font-light leading-[0.95]">
            <Split text={wedding.gallery.title} />
          </h2>
          <p data-fade className="mt-5 max-w-xs font-serif text-xl italic text-mocha md:text-2xl">
            {wedding.gallery.caption}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 items-start gap-3 md:mt-24 md:grid-cols-12 md:gap-x-6 md:gap-y-10">
          {images.gallery.map((img, i) => (
            <Photo
              key={img.src}
              src={img.src}
              alt={img.alt}
              sizes="(min-width: 768px) 33vw, 50vw"
              parallax
              className={`${layout[i % layout.length]} ${i % 4 === 0 ? "rounded-t-[999px]" : i % 4 === 2 ? "rounded-2xl" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
