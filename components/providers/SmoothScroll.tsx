"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <SmoothScroll /> — Lenis inertial scrolling
 * ─────────────────────────────────────────────────────────────────────────────
 *  Replaces the browser’s stepped wheel scrolling with a smooth, eased
 *  glide — the single biggest "feels expensive" upgrade a site can get.
 *
 *  Implementation notes:
 *    • Renders nothing; it only owns the Lenis instance + RAF loop.
 *    • Touch scrolling is left NATIVE (Lenis default) — phones already
 *      scroll smoothly and hijacking touch feels worse, not better.
 *    • Same-page anchor clicks (e.g. the hero’s "#services" CTA) are
 *      intercepted so Lenis animates them; the -96px offset clears the
 *      fixed navbar (matching the sections’ `scroll-mt-24`).
 *    • Disabled entirely for `prefers-reduced-motion` users — they get
 *      the browser’s native instant scrolling.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";

export default function SmoothScroll() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1, // scroll glide length in seconds — taste parameter
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    // Drive Lenis from the browser’s animation frame.
    let rafId = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    });

    // Animate same-page anchor links through Lenis instead of jumping.
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      const hash = anchor?.getAttribute("href");
      if (!hash || hash.length < 2) return;
      event.preventDefault();
      lenis.scrollTo(hash, { offset: -96 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return null;
}
