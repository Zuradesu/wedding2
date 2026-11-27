/**
 * Everything a client needs to edit lives in this file.
 * Photos are NOT configured here: replace the numbered files in public/images/
 * (see README.md → "HOW TO REPLACE PHOTOS").
 */

export const wedding = {
  /** Public URL of the deployed site (used for link previews). */
  siteUrl: "https://example.com",
  siteTitle: "Ahmad & Fatimah — The Wedding Invitation",
  siteDescription: "Ahmad & Fatimah are getting married on 20 September 2026. A story about love.",

  groom: {
    name: "Ahmad",
    label: "The Groom",
    relation: "Son of",
    parents: "Mr. Budi & Mrs. Heni",
  },

  bride: {
    name: "Fatimah",
    label: "The Bride",
    relation: "Daughter of",
    parents: "Mr. Rizki & Mrs. Susi",
  },

  hero: {
    eyebrow: "The Wedding Of",
    tagline: "A Story About Love",
  },

  cover: {
    eyebrow: "The Wedding Of",
    salutation: "Kepada Yth.",
    addressee: "Bapak/Ibu/Saudara/i",
    /** Shown when the link has no ?to=Guest Name */
    guestFallback: "Tamu Undangan",
    apology: "Mohon maaf jika ada kesalahan dalam penulisan nama / gelar.",
    openLabel: "Tap to open",
  },

  /**
   * Wedding date. `iso` drives the countdown (ISO 8601 with timezone offset,
   * +07:00 = WIB). `year`, `month` (1-12) and `day` draw the calendar.
   */
  date: {
    iso: "2026-09-20T08:00:00+07:00",
    year: 2026,
    month: 9,
    day: 20,
    monthName: "September",
    monthShort: "SEP",
    weekday: "Sunday",
    display: "20 September 2026",
    short: "20.09.2026",
  },

  countdownDone: "The big day has arrived. Thank you for your prayers.",

  verse: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    translation:
      "And among His signs is that He created for you partners from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy.",
    source: "Q.S. Ar-Rum : 21",
  },

  couple: {
    title: "Bride & Groom",
    salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    intro:
      "Glory be to Allah, who created His creatures in pairs. O Allah, may Your blessings accompany our marriage.",
    blessing: "May Allah SWT always bestow blessings upon our marriage.",
  },

  schedule: {
  eyebrow: "Akad & Reception",
  title: "Schedule",
  locationLabel: "Location",
  events: [
    {
      id: "akad",
      title: "Akad Nikah",
      date: "Sunday, 20 September 2026",
      time: "08:00 – 09:00 WIB",
      venue: "The Westin Surabaya",
      address: "Pakuwon Mall, Jl. Puncak Indah Lontar No. 2, Surabaya, East Java",
    },
    {
      id: "reception",
      title: "Reception",
      date: "Sunday, 20 September 2026",
      time: "11:00 – 14:00 WIB",
      venue: "Grand Ballroom – The Westin Surabaya",
      address: "Pakuwon Mall, Jl. Puncak Indah Lontar No. 2, Surabaya, East Java",
    },
  ],
},

  gallery: {
    eyebrow: "Memories",
    title: "Photo Gallery",
    caption: "Candid, unplanned, and our favourite kind.",
  },

  rsvp: {
    eyebrow: "Confirm your attendance",
    title: "RSVP",
    intro: "Please let us know if you can join us.",
    maxGuests: 4,
    maxWishLength: 300,
    /**
     * Leave empty for DEMO mode: responses are saved only in this browser (localStorage).
     * To collect real responses, set this to a URL that accepts a JSON POST,
     * e.g. a Google Apps Script web app, Formspree, or your own API route.
     */
    endpoint: "",
    storageKey: "ahmad-fatimah-rsvp-demo",
  },

  closing: {
    title: "Thank You",
    message:
      "It would be our joy if you could attend and give us your blessings and prayers.",
  },

  marquee: ["The Wedding Of", "20 September 2026", "Ahmad & Fatimah", "A Story About Love"],
} as const;

export type Wedding = typeof wedding;

/** Numbered photo files in public/images/. Replace the files, keep the names. */
export const images = {
  hero: "/images/1.jpg",
  opening: "/images/2.jpg",
  groom: "/images/3.jpg",
  bride: "/images/4.jpg",
  schedule: "/images/5.jpg",
  closing: "/images/10.jpg",
  gallery: [
    { src: "/images/6.jpg", alt: "A floral arch" },
    { src: "/images/7.jpg", alt: "A picnic on the hills at golden hour" },
    { src: "/images/8.jpg", alt: "Two wedding rings" },
    { src: "/images/9.jpg", alt: "A bouquet of blush and clay flowers" },
    { src: "/images/11.jpg", alt: "Hot air balloons over the hills" },
    { src: "/images/12.jpg", alt: "A mosque silhouette at dusk" },
    { src: "/images/13.jpg", alt: "Wildflowers from the wedding bouquet" },
    { src: "/images/14.jpg", alt: "Another picnic, another sunset" },
  ],
} as const;

export function mapsLink(event: { venue: string; address: string }) {
  const q = encodeURIComponent(`${event.venue} ${event.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
