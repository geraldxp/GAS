"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <FadeIn /> — reusable scroll-reveal wrapper (framer-motion)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Wrap any block in <FadeIn> to give it a subtle, professional
 *  fade-up entrance the first time it scrolls into view.
 *
 *  Usage:
 *    <FadeIn>            <h2>…</h2>              </FadeIn>
 *    <FadeIn delay={0.2}> <p>staggered copy</p>  </FadeIn>
 *
 *  Design decisions:
 *    - `once: true`  → elements animate a single time (no re-triggering
 *      while scrolling back up — calmer, more corporate).
 *    - `margin: -80px` → the reveal starts slightly *after* the element
 *      enters the viewport, so users actually see the motion.
 *    - Honors the OS-level "reduce motion" accessibility preference.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  /** Seconds to wait before animating — use for staggered sequences. */
  delay?: number;
  /** Initial vertical offset in px (positive = starts lower, rises up). */
  y?: number;
  className?: string;
};

export default function FadeIn({
  children,
  delay = 0,
  y = 24,
  className,
}: FadeInProps) {
  // Users with `prefers-reduced-motion` get instant, static content.
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      /* -50px: reveals fire slightly earlier — important on short mobile
         viewports where -80px could leave content invisible too long. */
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
