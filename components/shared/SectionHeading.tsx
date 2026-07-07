/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <SectionHeading /> — consistent eyebrow / title / description pattern
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every content section on the site opens with the same typographic
 *  hierarchy. Centralising it keeps spacing and colour perfectly
 *  consistent and makes a future rebrand a one-file change.
 * ─────────────────────────────────────────────────────────────────────────────
 */

type SectionHeadingProps = {
  /** Small uppercase kicker above the title, e.g. "What We Do". */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Pass the id used by the parent section’s aria-labelledby. */
  id?: string;
  align?: "left" | "center";
  /** Set true when rendered on a dark (brand-950) background. */
  dark?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p
          className={`text-sm font-bold uppercase tracking-[0.2em] ${
            dark ? "text-accent-400" : "text-accent-600"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        id={id}
        className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-brand-950"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
