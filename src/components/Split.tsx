type SplitProps = {
  text: string;
  by?: "words" | "chars";
  className?: string;
};

/** Splits text into masked spans so GSAP can slide them up. Screen readers get the full text. */
export function Split({ text, by = "words", className }: SplitProps) {
  const tokens = by === "words" ? text.split(" ") : Array.from(text);
  return (
    <span className={className} aria-label={text}>
      {tokens.map((token, i) => (
        <span key={`${token}-${i}`} aria-hidden="true">
          <span
            className="inline-block overflow-hidden pb-[0.14em] pr-[0.04em] align-bottom"
            style={{ marginBottom: "-0.14em" }}
          >
            <span data-word className="inline-block will-change-transform">
              {token === " " ? "\u00A0" : token}
            </span>
          </span>
          {by === "words" && i < tokens.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
