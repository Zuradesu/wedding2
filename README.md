# Ahmad & Fatimah — Wedding Invitation

> **Simple to look at. Fun to scroll.**

A single-page, mobile-first wedding invitation built with Next.js (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger and Lucide icons.

**Sections:** Cover ("Kepada Yth." + guest name) → Hero → Opening verse (Q.S. Ar-Rum : 21) → Bride & Groom → Save The Date (calendar + live countdown) → Schedule (akad & reception, each with a Location link) → Photo Gallery → RSVP → Thank You.

---

## Installation

Requires **Node.js 18.18+** (Node 20 or 22 recommended).

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Other commands:

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start the development server          |
| `npm run build`     | Create an optimized production build |
| `npm start`         | Serve the production build            |
| `npm run typecheck` | Run the TypeScript compiler checks    |

---

## Editing wedding information

**All text, dates, venues and settings live in one file: [`src/data/wedding.ts`](src/data/wedding.ts).** You don't need to touch any component.

| What to change                         | Where in `wedding.ts`                         |
| -------------------------------------- | --------------------------------------------- |
| Names, parents' names                  | `groom`, `bride`                              |
| Hero tagline                          | `hero`                                        |
| Wedding date, calendar & countdown     | `date`                                        |
| Message shown after the date has passed| `countdownDone`                               |
| Quran verse & translation              | `verse`                                       |
| Salam & opening words                  | `couple`                                      |
| Akad / Reception date, time, venue     | `schedule.events` (each has its own venue)    |
| Gallery & RSVP titles, max guests      | `gallery`, `rsvp`                             |
| Closing message                        | `closing`                                     |
| Scrolling text band                    | `marquee`                                     |
| Public site URL (link previews)        | `siteUrl`                                     |

**Date.** Edit `date.iso` (ISO 8601 **with a timezone offset**, e.g. `2026-09-20T08:00:00+07:00`) and also `date.year`, `date.month`, `date.day`, which draw the calendar (`+07:00` = WIB, `+08:00` = WITA, `+09:00` = WIT).

**Google Maps.** Each event's **Location** button is built from its `venue` + `address`. Use the exact venue name and address for the most accurate pin.

**Personalized guest links.** Add `?to=Guest Name` to the URL and the cover says "Dear Guest Name," and the RSVP name is pre-filled:

```
https://your-site.com/?to=Budi%20Santoso
```

**Colors & fonts.** Palette lives in `tailwind.config.ts` (`cream`, `blush`, `clay`, `mocha`, `ink`). Fonts (Cormorant Garamond, DM Sans, DM Mono) are bundled locally through `@fontsource`, so the site works offline and never calls Google Fonts.

---

## HOW TO REPLACE PHOTOS

Clients only need to **replace the numbered files in `public/images/` and keep the same filenames.** No code changes required.

| File     | Where it appears                    | Best shape                |
| -------- | ----------------------------------- | ------------------------- |
| `1.jpg`  | Hero (couple photo)                 | Portrait 4:5              |
| `2.jpg`  | Opening verse                       | Portrait 4:5              |
| `3.jpg`  | Groom portrait                      | Portrait 4:5              |
| `4.jpg`  | Bride portrait                      | Portrait 4:5              |
| `5.jpg`  | Schedule (venue)                    | Square or landscape       |
| `6.jpg`  | Gallery                             | Portrait 3:4              |
| `7.jpg`  | Gallery                             | Landscape 4:3             |
| `8.jpg`  | Gallery                             | Square                    |
| `9.jpg`  | Gallery                             | Portrait 3:4              |
| `10.jpg` | Closing (full-width)                | Landscape, wide           |
| `11.jpg` | Gallery                             | Landscape 4:3             |
| `12.jpg` | Gallery                             | Portrait 3:4              |
| `13.jpg` | Gallery                             | Square                    |
| `14.jpg` | Gallery                             | Portrait 3:4              |

Steps:

1. Prepare your photo as a **`.jpg`** (lowercase extension).
2. Name it exactly like the file you are replacing (e.g. `1.jpg`).
3. Drop it into `public/images/`, overwriting the placeholder.
4. Refresh the browser. If you still see the old photo, restart `npm run dev` (or delete the `.next` folder and rebuild).

Tips:

- Any aspect ratio works. Photos are cropped to fit (`object-cover`), so keep faces near the center.
- Use at least **1600 px** on the long side. Next.js automatically resizes and serves WebP/AVIF, so no manual optimization is needed. Keep originals under ~3 MB.
- The gallery has 8 slots (`6–9` and `11–14`). To show fewer photos, delete entries from `images.gallery` in `src/data/wedding.ts`.
- The included images are simple illustrated placeholders in the site palette (hijab-style bride, mosque silhouette).

---

## RSVP: demo mode vs. real submissions

The RSVP form is fully validated (name, attendance, guest count, wishes length) and shows success and error feedback.

**By default there is no backend, so the RSVP runs in preview (demo) mode:** responses are saved only in the visitor's own browser (`localStorage`) and are **not sent to anyone**. The form says so clearly.

To collect real responses, set `rsvp.endpoint` in `src/data/wedding.ts` to any URL that accepts a JSON `POST`, for example a Google Apps Script web app, Formspree, or your own API. The form posts:

```json
{
  "name": "Budi Santoso",
  "attending": true,
  "guests": 2,
  "wish": "Barakallahu lakuma",
  "submittedAt": "2026-11-25T03:00:00.000Z"
}
```

If the request fails, the guest sees an error and can retry. Preview mode is automatically turned off as soon as an endpoint is set.

---

## Motion & accessibility

- GSAP + ScrollTrigger drive subtle reveals: masked text, image reveals, a settling polaroid, a scroll-scrubbed marquee and date. Parallax is desktop-only to keep phones smooth.
- **`prefers-reduced-motion` is respected**: all animations are skipped and everything is visible immediately.
- The page stays still behind the cover until the invitation is opened.
- Keyboard-friendly form, visible focus states, labelled controls and `aria-live` feedback.

---

## Project structure

```
public/images/        Numbered photos (1.jpg … 14.jpg)
src/data/wedding.ts   All editable wedding content
src/app/              Layout, global styles, page
src/components/       Cover, Hero, Marquee, Opening, Couple, SaveTheDate,
                      Countdown, Schedule, Gallery, Rsvp, Closing, helpers
src/lib/motion.ts     GSAP / ScrollTrigger animation setup
src/lib/useCountdown.ts  Live countdown hook
```

## Deploying

Works on any Node host. On Vercel: import the repo and deploy, no settings needed. Remember to set `siteUrl` in `src/data/wedding.ts` to your real domain.
