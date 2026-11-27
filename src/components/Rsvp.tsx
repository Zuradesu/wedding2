"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { Split } from "./Split";
import { wedding } from "@/data/wedding";

type Attendance = "yes" | "no" | "";
type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<"name" | "attendance" | "guests" | "wish", string>>;

const { rsvp } = wedding;
const isDemo = rsvp.endpoint.trim() === "";

const fieldClass =
  "w-full border-0 border-b border-mocha/40 bg-transparent px-0 py-3 font-serif text-2xl text-ink placeholder:text-mocha/50 transition-colors focus:border-clay focus:shadow-[0_1px_0_0_#D88F78] focus:outline-none";

export function Rsvp({ guest }: { guest: string }) {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance>("");
  const [guests, setGuests] = useState(1);
  const [wish, setWish] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");
  const [sentAttending, setSentAttending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (guest) setName((current) => current || guest);
  }, [guest]);

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please enter the guest name (at least 2 characters).";
    if (!attendance) next.attendance = "Let us know if you can make it.";
    if (attendance === "yes" && (guests < 1 || guests > rsvp.maxGuests)) {
      next.guests = `Guests must be between 1 and ${rsvp.maxGuests}.`;
    }
    if (wish.length > rsvp.maxWishLength) {
      next.wish = `Please keep your wishes under ${rsvp.maxWishLength} characters.`;
    }
    return next;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = ["name", "attendance", "guests", "wish"].find((k) => k in found);
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }

    const payload = {
      name: name.trim(),
      attending: attendance === "yes",
      guests: attendance === "yes" ? guests : 0,
      wish: wish.trim(),
      submittedAt: new Date().toISOString(),
    };

    setStatus("sending");
    try {
      if (isDemo) {
        await new Promise((r) => setTimeout(r, 700));
        const list: unknown[] = JSON.parse(localStorage.getItem(rsvp.storageKey) ?? "[]");
        list.push(payload);
        localStorage.setItem(rsvp.storageKey, JSON.stringify(list));
      } else {
        const res = await fetch(rsvp.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      }
      setSentName(payload.name);
      setSentAttending(payload.attending);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setStatus("idle");
    setErrors({});
  }

  return (
    <section id="rsvp" className="px-5 pb-24 pt-8 md:px-10 md:pb-40 md:pt-16">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-12 md:gap-x-12">
        <div className="md:col-span-5">
          <p data-fade className="font-mono text-xs uppercase tracking-[0.18em] text-clay">
            {rsvp.eyebrow}
          </p>
          <h2 data-words className="mt-3 font-serif text-[clamp(3rem,9vw,6.25rem)] font-light leading-[0.95]">
            <Split text={rsvp.title} />
          </h2>
          <p data-fade className="mt-6 max-w-xs font-serif text-xl text-mocha md:text-2xl">
            {rsvp.intro}
          </p>
        </div>

        <div data-fade className="md:col-span-7 md:col-start-6">
          {status === "success" ? (
            <div role="status" className="animate-rise rounded-3xl bg-blush p-8 md:p-12">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-clay text-cream">
                <Check className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-serif text-4xl font-light md:text-5xl">
                {sentAttending ? `Thank you, ${sentName}!` : `Thank you, ${sentName}.`}
              </h3>
              <p className="mt-3 max-w-md text-ink/80">
                {sentAttending
                  ? "Your RSVP has been received. See you at the celebration, insha'Allah."
                  : "Thank you for letting us know. Your prayers mean the world to us."}
              </p>
              {isDemo ? (
                <p className="mt-5 rounded-xl bg-cream/70 px-4 py-3 text-sm text-mocha">
                  Preview mode: this response is saved on this device only and has not been sent to the couple.
                </p>
              ) : null}
              <button
                type="button"
                onClick={reset}
                className="mt-6 text-sm font-medium underline underline-offset-4 hover:text-clay"
              >
                Edit my response
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-10">
              <div>
                <label htmlFor="rsvp-name" className="text-sm text-mocha">
                  Guest name
                </label>
                <input
                  id="rsvp-name"
                  data-field="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  placeholder="Full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "err-name" : undefined}
                  className={fieldClass}
                />
                {errors.name ? (
                  <p id="err-name" role="alert" className="mt-2 text-sm text-[#a4452f]">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <fieldset>
                <legend className="text-sm text-mocha">Will you attend?</legend>
                <div className="mt-3 flex flex-wrap gap-3">
                  {(
                    [
                      { value: "yes", label: "Insha'Allah, I'll attend" },
                      { value: "no", label: "Unable to attend" },
                    ] as const
                  ).map((o, i) => (
                    <label key={o.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="attendance"
                        value={o.value}
                        data-field={i === 0 ? "attendance" : undefined}
                        checked={attendance === o.value}
                        onChange={() => setAttendance(o.value)}
                        className="peer sr-only"
                      />
                      <span className="inline-block rounded-full border border-ink/30 px-5 py-3 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay hover:border-ink">
                        {o.label}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.attendance ? (
                  <p role="alert" className="mt-2 text-sm text-[#a4452f]">
                    {errors.attendance}
                  </p>
                ) : null}
              </fieldset>

              {attendance === "yes" ? (
                <div className="animate-rise">
                  <p id="guest-label" className="text-sm text-mocha">
                    Number of guests (including you)
                  </p>
                  <div className="mt-3 flex items-center gap-5" role="group" aria-labelledby="guest-label">
                    <button
                      type="button"
                      data-field="guests"
                      aria-label="One fewer guest"
                      disabled={guests <= 1}
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="grid h-11 w-11 place-items-center rounded-full border border-ink/30 transition-colors hover:border-ink disabled:opacity-30"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <output aria-live="polite" className="w-8 text-center font-mono text-3xl tabular-nums">
                      {guests}
                    </output>
                    <button
                      type="button"
                      aria-label="One more guest"
                      disabled={guests >= rsvp.maxGuests}
                      onClick={() => setGuests((g) => Math.min(rsvp.maxGuests, g + 1))}
                      className="grid h-11 w-11 place-items-center rounded-full border border-ink/30 transition-colors hover:border-ink disabled:opacity-30"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  {errors.guests ? (
                    <p role="alert" className="mt-2 text-sm text-[#a4452f]">
                      {errors.guests}
                    </p>
                  ) : null}
                </div>
              ) : null}

              <div>
                <label htmlFor="rsvp-wish" className="text-sm text-mocha">
                  Wishes &amp; prayers <span className="text-mocha/70">(optional)</span>
                </label>
                <textarea
                  id="rsvp-wish"
                  data-field="wish"
                  rows={3}
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  placeholder="Write your wishes and prayers…"
                  aria-invalid={Boolean(errors.wish)}
                  aria-describedby="wish-count"
                  className={`${fieldClass} resize-none`}
                />
                <p
                  id="wish-count"
                  className={`mt-1 text-right font-mono text-xs ${wish.length > rsvp.maxWishLength ? "text-[#a4452f]" : "text-mocha"}`}
                >
                  {wish.length}/{rsvp.maxWishLength}
                </p>
                {errors.wish ? (
                  <p role="alert" className="text-sm text-[#a4452f]">
                    {errors.wish}
                  </p>
                ) : null}
              </div>

              {status === "error" ? (
                <p role="alert" className="rounded-xl bg-blush px-4 py-3 text-sm text-[#a4452f]">
                  We couldn&apos;t send your RSVP. Check your connection and try again.
                </p>
              ) : null}

              <div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-full bg-clay px-9 py-4 text-base font-medium text-ink transition-colors hover:bg-ink hover:text-cream disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send RSVP"}
                </button>
                {isDemo ? (
                  <p className="mt-4 max-w-sm text-xs leading-relaxed text-mocha">
                    Preview mode: no backend is configured yet, so responses are saved in this browser only.
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
