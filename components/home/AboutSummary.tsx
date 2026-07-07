import Link from "next/link";
import { ArrowRight, CheckCircle2, HardHat } from "lucide-react";

import FadeIn from "@/components/motion/FadeIn";
import SectionHeading from "@/components/shared/SectionHeading";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <AboutSummary /> — brief company introduction on the Home page
 * ─────────────────────────────────────────────────────────────────────────────
 *  Two-column layout: narrative + differentiators on the left, visual on
 *  the right. The visual is currently a branded CSS placeholder — swap it
 *  for a real site photograph via next/image (see TODO in the markup).
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Credibility bullet points. TODO: verify certifications with the client. */
const differentiators = [
  "Experienced, professionally certified engineering leadership",
  "Rigorous HSE culture on every site — safety is non-negotiable",
  "Proven delivery for federal, state and private sector clients",
  "Modern heavy-equipment capability for demanding scopes of work",
];

export default function AboutSummary() {
  return (
    <section
      aria-labelledby="about-summary-heading"
      className="bg-white py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* ── Left: narrative ──────────────────────────────────────────── */}
        <FadeIn>
          <SectionHeading
            eyebrow="Who We Are"
            id="about-summary-heading"
            title="A Trusted Partner for Critical Infrastructure"
            description="Gas Contracting Company Nigeria Limited exists to deliver sustainable, high-quality infrastructure and engineering solutions that drive economic growth and community development across Nigeria."
          />

          {/* Differentiator checklist. */}
          <ul className="mt-8 space-y-4">
            {differentiators.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={22}
                  className="mt-0.5 shrink-0 text-accent-500"
                  aria-hidden
                />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 text-base font-bold text-brand-700 transition hover:text-brand-950"
          >
            Learn More About Us
            <ArrowRight size={18} aria-hidden />
          </Link>
        </FadeIn>

        {/* ── Right: visual ────────────────────────────────────────────── */}
        <FadeIn delay={0.15}>
          <figure className="relative">
            {/*
              TODO: replace this branded placeholder with real photography:
              <Image src="/images/about-team.jpg" alt="Engineers reviewing
              drawings on site" width={960} height={720}
              className="rounded-2xl object-cover" />
            */}
            <div
              className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950"
              role="img"
              aria-label="Placeholder graphic representing engineering works"
            >
              <div aria-hidden className="absolute inset-0 bg-blueprint-grid" />
              <HardHat size={120} className="relative text-white/15" aria-hidden />
            </div>

            {/* Floating stat card — anchors the visual with a proof point. */}
            {/* TODO: replace the figure with the company’s real track record. */}
            <figcaption className="absolute -bottom-8 left-6 max-w-[230px] rounded-xl bg-accent-500 p-6 shadow-xl">
              <p className="text-4xl font-extrabold text-brand-950">12+</p>
              <p className="mt-1 text-sm font-semibold leading-snug text-brand-900">
                Years of combined engineering expertise
              </p>
            </figcaption>
          </figure>
        </FadeIn>
      </div>
    </section>
  );
}
