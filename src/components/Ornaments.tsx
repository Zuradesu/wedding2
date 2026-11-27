import type { SVGProps } from "react";

export function HeartMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 2.7 5 6 5c2.1 0 3.4 1.2 4.2 2.4h3.6C14.6 6.2 15.9 5 18 5c3.3 0 5.1 3.4 3.6 6.7C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

export function Squiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
      <path d="M2 7c6-8 10-8 16 0s10 8 16 0 10-8 16 0 10 8 16 0 10-8 16 0 10 8 16 0" />
    </svg>
  );
}

export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12 0c.8 6.7 5.3 11.2 12 12-6.7.8-11.2 5.3-12 12-.8-6.7-5.3-11.2-12-12 6.7-.8 11.2-5.3 12-12z" />
    </svg>
  );
}
