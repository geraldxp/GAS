/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <GrainOverlay /> — animated film-grain texture over the whole site
 * ─────────────────────────────────────────────────────────────────────────────
 *  Kills the "sterile gradient" look. The noise is an inline SVG
 *  `feTurbulence` data-URI (see `bg-grain` in app/globals.css) — zero
 *  network requests, unlike a GIF. The element is oversized to 200% and
 *  jittered with a `steps()` keyframe animation so the static crackles
 *  like film grain.
 *
 *    • pointer-events-none → never intercepts clicks or drags.
 *    • ~4% opacity → felt more than seen.
 *    • motion-reduce:animate-none → static texture for reduced motion.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function GrainOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed -inset-[50%] z-[90] h-[200%] w-[200%] animate-grain bg-grain opacity-[0.04] motion-reduce:animate-none"
    />
  );
}
