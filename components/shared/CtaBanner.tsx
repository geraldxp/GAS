import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/motion/FadeIn";
import Magnetic from "@/components/motion/Magnetic";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <CtaBanner /> — closing call-to-action band
 * ─────────────────────────────────────────────────────────────────────────────
 *  Reused at the bottom of the Home, About and Projects pages so every
 *  journey ends with a clear next step: starting a conversation.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function CtaBanner() {
  return (
    <section aria-label="Start a project" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-brand-950 px-8 py-16 sm:px-14">
            {/* Decorative accent glow + blueprint grid. */}
            <div aria-hidden className="absolute inset-0 bg-blueprint-grid" />
            <div
              aria-hidden
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Have an infrastructure project in mind?
                </h2>
                <p className="mt-4 text-lg text-slate-300">
                  Partner with an engineering team that delivers safely, to
                  specification and on schedule — from feasibility to
                  final handover.
                </p>
              </div>

              {/* Primary CTA — magnetic hover. Swap the inner link for
                  shadcn/ui <Button size="lg"> if installed. */}
              <Magnetic className="inline-block shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-8 py-4 text-base font-bold text-brand-950 transition hover:bg-accent-400"
                >
                  Request a Proposal
                  <ArrowRight size={18} aria-hidden />
                </Link>
              </Magnetic>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
