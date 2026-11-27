import { Navigation } from "lucide-react";
import { Photo } from "./Photo";
import { Split } from "./Split";
import { images, mapsLink, wedding } from "@/data/wedding";

export function Schedule() {
  const { schedule } = wedding;
  return (
    <section id="schedule" className="px-5 py-24 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <p data-fade className="font-mono text-xs uppercase tracking-[0.18em] text-clay">
          {schedule.eyebrow}
        </p>
        <h2 data-words className="mt-3 font-serif text-[clamp(3rem,9vw,6.25rem)] font-light leading-[0.95]">
          <Split text={schedule.title} />
        </h2>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-x-12">
          <div className="md:col-span-5">
            <div data-tilt data-rot="3" style={{ transform: "rotate(3deg)" }} className="mx-auto max-w-sm md:mx-0">
              <div className="bg-cream p-2 shadow-[0_18px_40px_-24px_rgba(48,43,41,0.5)] ring-1 ring-ink/10 md:p-3">
                <Photo
                  src={images.schedule}
                  alt="The wedding venue"
                  sizes="(min-width: 768px) 30vw, 80vw"
                  className="aspect-square"
                />
              </div>
            </div>
          </div>

          <ul className="md:col-span-7">
            {schedule.events.map((e) => (
              <li
                key={e.id}
                data-fade
                className="border-t border-dashed border-ink/35 py-9 first:border-t-0 first:pt-0 md:py-12"
              >
                <h3 className="font-serif text-4xl font-light md:text-6xl">{e.title}</h3>
                <p className="mt-4 text-mocha">{e.date}</p>
                <p className="mt-1 font-mono text-sm">{e.time}</p>
                <p className="mt-5 font-medium">{e.venue}</p>
                <p className="text-sm text-ink/75">{e.address}</p>
                <a
                  href={mapsLink(e)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-mocha"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  {schedule.locationLabel}
                  <span className="sr-only"> for {e.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
