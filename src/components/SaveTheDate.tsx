import { Countdown } from "./Countdown";
import { Split } from "./Split";
import { HeartMark } from "./Ornaments";
import { wedding } from "@/data/wedding";

const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

function Calendar() {
  const { year, month, day, monthName } = wedding.date;
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const total = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: Array<number | null> = [
    ...Array.from({ length: first }, () => null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ];

  return (
    <div data-fade aria-label={`${monthName} ${year} calendar`} role="group">
      <p className="font-mono text-sm uppercase tracking-[0.18em] text-mocha">
        {monthName} {year}
      </p>
      <div className="mt-5 grid grid-cols-7 gap-y-2 text-center">
        {weekdays.map((w, i) => (
          <span key={i} className="pb-2 font-mono text-xs text-mocha">
            {w}
          </span>
        ))}
        {cells.map((c, i) =>
          c === null ? (
            <span key={`e${i}`} />
          ) : c === day ? (
            <span key={c} className="relative mx-auto grid h-10 w-10 place-items-center rounded-full bg-clay font-mono text-sm text-cream md:h-11 md:w-11">
              {c}
              <HeartMark className="absolute -right-1 -top-1 h-4 w-4 text-ink" />
            </span>
          ) : (
            <span key={c} className="grid h-10 place-items-center font-mono text-sm tabular-nums text-ink/80 md:h-11">
              {c}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

export function SaveTheDate() {
  const { date } = wedding;
  return (
    <section id="save-the-date" className="relative overflow-hidden bg-blush px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <h2 data-words className="font-serif text-[clamp(2.75rem,8vw,5.5rem)] font-light leading-none">
          <Split text="Save The Date" />
        </h2>

        <div className="mt-8 grid gap-14 md:mt-12 md:grid-cols-12 md:items-end md:gap-x-12">
          <div className="md:col-span-7">
            <div className="flex items-end gap-4 md:gap-8">
              <p
                data-slide-x="-25"
                aria-hidden="true"
                className="font-serif text-[clamp(9rem,42vw,22rem)] font-light leading-[0.72] tracking-[-0.04em] text-ink will-change-transform"
              >
                {date.day}
              </p>
              <div data-fade className="pb-2 font-serif text-2xl italic leading-tight text-mocha md:pb-6 md:text-5xl">
                <p>{date.monthName}</p>
                <p>{date.year}</p>
                <p className="mt-2 font-sans text-sm not-italic text-ink md:text-base">{date.weekday}</p>
              </div>
              <span className="sr-only">
                {date.weekday}, {date.display}
              </span>
            </div>
          </div>
          <div className="md:col-span-5">
            <Calendar />
          </div>
        </div>

        <div data-fade className="mt-16 max-w-3xl md:mt-24">
          <Countdown />
        </div>
      </div>
    </section>
  );
}
