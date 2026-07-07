import type { Metadata } from "next";

import PageHeader from "@/components/shared/PageHeader";
import Portfolio from "@/components/Portfolio";
import CtaBanner from "@/components/shared/CtaBanner";

/**
 * PROJECTS ROUTE — /projects
 * Thin route wrapper around the <Portfolio /> grid (Task C deliverable).
 * The grid, its TypeScript interface and the mock data all live in
 * components/Portfolio.tsx — swap the real project list in there.
 */
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected civil engineering, dam rehabilitation, dredging and infrastructure projects delivered by Gas Contracting Company Nigeria Limited.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Portfolio"
        title="Proven Delivery Across Nigeria"
        description="A selection of civil, water resources, project management and procurement engagements. Filter by service line to explore our track record."
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Portfolio />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
