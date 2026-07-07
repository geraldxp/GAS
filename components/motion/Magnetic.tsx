"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <Magnetic /> — magnetic hover wrapper for CTAs
 * ─────────────────────────────────────────────────────────────────────────────
 *  Wrap any element (usually a button/link) and it will be gently pulled
 *  toward the cursor while hovered, springing back to rest on leave:
 *
 *    <Magnetic><Link href="/contact">Request a Proposal</Link></Magnetic>
 *
 *  Implementation:
 *    • useMotionValue + useSpring → buttery, GPU-friendly transform with
 *      zero React re-renders during mouse movement.
 *    • `strength` scales the pull (0.3 ≈ subtle-premium; 1 = glued).
 *    • Touch devices fire no mousemove — safely inert on mobile.
 *    • Reduced-motion users get a completely static element.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type MagneticProps = {
  children: ReactNode;
  /** 0–1: how strongly the element chases the cursor. */
  strength?: number;
  className?: string;
};

export default function Magnetic({
  children,
  strength = 0.3,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Springs give the "pull" its weight; tweak for stiffer/looser feel.
  const springX = useSpring(x, { stiffness: 180, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 15, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    // Offset of the cursor from the element’s centre, scaled by strength.
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      /* Default to inline-block, but let callers own the display entirely —
         e.g. the Navbar passes "hidden lg:inline-block" for its desktop-only
         CTA, which a hardcoded inline-block would override. */
      className={className ?? "inline-block"}
    >
      {children}
    </motion.div>
  );
}
