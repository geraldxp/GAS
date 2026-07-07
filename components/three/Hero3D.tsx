"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <Hero3D /> — lazy-loading wrapper around the 3D construction scene
 * ─────────────────────────────────────────────────────────────────────────────
 *  Why a wrapper?
 *    1. three.js only runs in the browser → `next/dynamic` with
 *       `ssr: false` keeps it out of the server render entirely.
 *    2. The ~150 KB (gzipped) three.js runtime is code-split: it starts
 *       downloading after the page is interactive, while visitors see a
 *       lightweight branded placeholder.
 *    3. Capability detection happens HERE and is passed down:
 *         animated    ← !prefers-reduced-motion
 *         interactive ← fine pointer (mouse/trackpad) only.
 *       On touch devices the scene auto-rotates instead of accepting
 *       drags, so it can never hijack page scrolling.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { Rotate3d } from "lucide-react";

/* Lightweight placeholder shown while the three.js chunk downloads. */
function SceneFallback() {
  return (
    <div
      aria-hidden
      className="grid h-full w-full animate-pulse place-items-center"
    >
      <Rotate3d size={72} className="text-white/10" />
    </div>
  );
}

/* Client-only, code-split import of the actual canvas. */
const ConstructionScene = dynamic(() => import("./ConstructionScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export default function Hero3D() {
  const prefersReducedMotion = useReducedMotion();

  // Drag controls only make sense for mouse/trackpad users. Detected in
  // an effect (not render) to keep server and client HTML identical.
  const [interactive, setInteractive] = useState(false);
  useEffect(() => {
    setInteractive(window.matchMedia("(pointer: fine)").matches);
  }, []);

  return (
    <div
      role="img"
      aria-label="Interactive 3D model of a construction site: a tower crane lifting a steel beam beside a building under construction"
      className="relative h-full w-full"
    >
      <ConstructionScene
        animated={!prefersReducedMotion}
        interactive={interactive}
      />

      {/* Interaction hint — only shown when dragging is actually enabled.
          pointer-events-none so it never blocks the drag itself. */}
      {interactive && (
        <p className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
          <Rotate3d size={14} className="text-accent-400" aria-hidden />
          Drag to explore the site
        </p>
      )}
    </div>
  );
}
