import {
  Building2,
  ClipboardCheck,
  Truck,
  Waves,
  type LucideIcon,
} from "lucide-react";

import FadeIn from "@/components/motion/FadeIn";
import SectionHeading from "@/components/shared/SectionHeading";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <ServicesGrid /> — the four core service lines
 * ─────────────────────────────────────────────────────────────────────────────
 *  Data-driven: edit the `services` array to add, remove or reword a
 *  service without touching the card markup. Cards stagger in on scroll
 *  via the shared <FadeIn> wrapper (delay = index * 0.1s).
 *
 *  The section carries id="services" so the Hero’s secondary CTA can
 *  smooth-scroll here; `scroll-mt-24` offsets the fixed navbar height.
 * ─────────────────────────────────────────────────────────────────────────────
 */

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Building2,
    title: "Civil Engineering & Heavy Construction",
    description:
      "Roads, drainage, structures and earthworks delivered with disciplined QA/QC — engineered to endure Nigeria’s toughest operating conditions.",
  },
  {
    icon: Waves,
    title: "Water Resources Infrastructure",
    description:
      "Dam rehabilitation, dredging, irrigation and flood-control works that protect communities and unlock agricultural and economic potential.",
  },
  {
    icon: ClipboardCheck,
    title: "Project Management & Consultancy",
    description:
      "End-to-end delivery oversight — feasibility studies, design review, site supervision and contract administration that keep projects on budget.",
  },
  {
    icon: Truck,
    title: "Procurement & Logistics",
    description:
      "Transparent sourcing of equipment and materials, with dependable nationwide logistics that keep programmes of work moving.",
  },
];

export default function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-slate-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="What We Do"
            id="services-heading"
            title="Core Service Lines"
            description="Four integrated capabilities that let us take infrastructure from concept to commissioning under one accountable team."
            align="center"
          />
        </FadeIn>

        {/* Responsive card grid: 1 → 2 → 4 columns. */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.1}>
              {/* Swap <article> body for shadcn/ui <Card> if installed. */}
              <article className="group h-full rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                {/* Icon chip inverts to amber on hover — small, purposeful delight. */}
                <div className="grid h-13 w-13 place-items-center rounded-xl bg-brand-950 p-3 text-accent-400 transition group-hover:bg-accent-500 group-hover:text-brand-950">
                  <service.icon size={26} strokeWidth={1.8} aria-hidden />
                </div>

                <h3 className="mt-6 text-lg font-bold leading-snug text-brand-950">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
