"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO COMPONENT & DATA STRUCTURE — Task C
 * ─────────────────────────────────────────────────────────────────────────────
 *  A dynamic, filterable project grid.
 *
 *  ★ SWAPPING IN REAL PROJECT DATA (tomorrow):
 *    1. Replace the entries in `portfolioProjects` below — the UI maps
 *       over the array, so nothing else needs to change.
 *    2. Keep each object shaped like the `PortfolioProject` interface;
 *       TypeScript will flag any missing or misspelled field.
 *    3. Category filter buttons are DERIVED from the data — categories
 *       that appear in the array automatically appear as filters.
 *    4. When project photos are available, drop them in /public/projects/
 *       and follow the TODO inside <ProjectCard /> to switch the branded
 *       placeholder for a real <Image />.
 *
 *  This is a Client Component ("use client") because the category filter
 *  is interactive state. If you later fetch projects from a CMS, fetch in
 *  a Server Component parent and pass them down via the `projects` prop.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CalendarDays,
  ClipboardCheck,
  Landmark,
  MapPin,
  Truck,
  Waves,
  type LucideIcon,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
 *  1. TYPES
 * ═══════════════════════════════════════════════════════════════════════════ */

/** The four service lines — must mirror the Services grid on the Home page. */
export type ProjectCategory =
  | "Civil Engineering"
  | "Water Resources"
  | "Project Management"
  | "Procurement & Logistics";

export type ProjectStatus = "Completed" | "Ongoing";

/** Shape of a single portfolio entry. Real client data must match this. */
export interface PortfolioProject {
  /** Unique, stable id — used as the React key (e.g. "daberam-dam"). */
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Commissioning body or employer, e.g. "Federal Ministry of Water Resources". */
  client: string;
  /** Human-readable location, e.g. "Daberam, Katsina State". */
  location: string;
  /** Display string — a year ("2023") or a range ("2022 – Present"). */
  year: string;
  /** 1–2 sentence scope summary shown on the card (clamped to 3 lines). */
  summary: string;
  /** Path under /public, e.g. "/projects/daberam-dam.jpg". */
  image: string;
  /** Optional flag for future use (e.g. pinning to the Home page). */
  featured?: boolean;
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  2. MOCK DATA — ⚠️ PLACEHOLDERS ONLY. Replace with the client’s real
 *     project list. Every field below is illustrative, not factual.
 * ═══════════════════════════════════════════════════════════════════════════ */

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "daberam-dam-rehabilitation",
    title: "Daberam Dam Rehabilitation Project",
    category: "Water Resources",
    status: "Completed",
    client: "Federal Ministry of Water Resources", // TODO: confirm
    location: "Daberam, Katsina State",
    year: "2023",
    summary:
      "Comprehensive rehabilitation of the Daberam Dam — embankment reinforcement, spillway remediation and reservoir dredging to restore storage capacity and downstream irrigation supply.",
    image: "/projects/daberam-dam.jpg",
    featured: true,
  },
  {
    id: "kado-district-roads",
    title: "Kado District Road Network & Drainage",
    category: "Civil Engineering",
    status: "Ongoing",
    client: "Federal Capital Development Authority", // TODO: confirm
    location: "Kado, Abuja FCT",
    year: "2024 – Present",
    summary:
      "Construction of asphalt-surfaced access roads with integrated stormwater drainage, kerbs and street furniture across the Kado district corridor.",
    image: "/projects/kado-roads.jpg",
  },
  {
    id: "river-dredging-flood-control",
    title: "River Channel Dredging & Flood Control Works",
    category: "Water Resources",
    status: "Completed",
    client: "State Ministry of Environment", // TODO: confirm
    location: "Placeholder State", // TODO: real location
    year: "2022",
    summary:
      "Mechanical dredging of silted river channels and construction of embankment protection works to safeguard riverside communities from seasonal flooding.",
    image: "/projects/river-dredging.jpg",
  },
  {
    id: "rural-water-supply-scheme",
    title: "Rural Water Supply & Reticulation Scheme",
    category: "Water Resources",
    status: "Completed",
    client: "State Water Board", // TODO: confirm
    location: "Placeholder LGA", // TODO: real location
    year: "2021",
    summary:
      "Borehole development, elevated storage and pipeline reticulation delivering potable water to underserved rural communities.",
    image: "/projects/water-supply.jpg",
  },
  {
    id: "infrastructure-pmo-support",
    title: "Infrastructure Programme Management Support",
    category: "Project Management",
    status: "Ongoing",
    client: "Federal Government Agency", // TODO: confirm
    location: "Abuja FCT",
    year: "2023 – Present",
    summary:
      "Embedded programme-management office support — planning, cost control, progress reporting and contractor supervision across a multi-site infrastructure portfolio.",
    image: "/projects/pmo-support.jpg",
  },
  {
    id: "heavy-equipment-procurement",
    title: "Heavy Equipment Procurement & Delivery",
    category: "Procurement & Logistics",
    status: "Completed",
    client: "Private Sector Client", // TODO: confirm
    location: "Nationwide",
    year: "2022",
    summary:
      "End-to-end sourcing, importation, customs clearance and nationwide delivery of heavy construction equipment and critical spares.",
    image: "/projects/equipment-procurement.jpg",
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
 *  3. PRESENTATION HELPERS
 * ═══════════════════════════════════════════════════════════════════════════ */

/** Icon shown on each card’s placeholder media area, keyed by category. */
const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  "Civil Engineering": Building2,
  "Water Resources": Waves,
  "Project Management": ClipboardCheck,
  "Procurement & Logistics": Truck,
};

/** Status badge colour treatments. */
const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-emerald-500/90 text-white",
  Ongoing: "bg-accent-500 text-brand-950",
};

/**
 * Filter options are derived from the data itself, so tomorrow’s real
 * project list automatically produces the right set of filter buttons.
 */
const filterOptions: Array<ProjectCategory | "All"> = [
  "All",
  ...Array.from(new Set(portfolioProjects.map((p) => p.category))),
];

/* ═══════════════════════════════════════════════════════════════════════════
 *  4. CARD SUB-COMPONENT
 * ═══════════════════════════════════════════════════════════════════════════ */

function ProjectCard({ project }: { project: PortfolioProject }) {
  const CategoryIcon = categoryIcons[project.category];

  return (
    /*
     * motion.article + `layout` lets cards glide into their new grid
     * positions when the filter changes; initial/animate/exit handle
     * the fade of entering/leaving cards via <AnimatePresence>.
     */
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-xl"
    >
      {/* ── Media area ─────────────────────────────────────────────────
          Branded CSS placeholder until real photography arrives.
          TODO: swap the inner <div> for
            <Image src={project.image} alt={project.title} fill
                   className="object-cover" />
          (remember to keep the parent `relative`). */}
      <div className="relative grid aspect-[16/10] shrink-0 place-items-center overflow-hidden bg-gradient-to-br from-brand-800 to-brand-950">
        <div aria-hidden className="absolute inset-0 bg-blueprint-grid" />
        <CategoryIcon
          size={56}
          strokeWidth={1.4}
          className="relative text-white/20 transition duration-300 group-hover:scale-110 group-hover:text-accent-400/40"
          aria-hidden
        />

        {/* Status badge — top-left of the media area. */}
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${statusStyles[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      {/* ── Card body ──────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-600">
          {project.category}
        </p>

        <h3 className="mt-2 text-lg font-bold leading-snug text-brand-950">
          {project.title}
        </h3>

        {/* Clamped so uneven summary lengths don’t break the grid rhythm. */}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {project.summary}
        </p>

        {/* Meta block pinned to the card’s bottom edge. */}
        <ul className="mt-auto space-y-2 pt-5 text-sm text-slate-500">
          <li className="flex items-center gap-2">
            <MapPin size={15} className="shrink-0 text-brand-400" aria-hidden />
            {project.location}
          </li>
          <li className="flex items-center gap-2">
            <CalendarDays size={15} className="shrink-0 text-brand-400" aria-hidden />
            {project.year}
          </li>
          <li className="flex items-center gap-2">
            <Landmark size={15} className="shrink-0 text-brand-400" aria-hidden />
            {project.client}
          </li>
        </ul>
      </div>
    </motion.article>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  5. PORTFOLIO GRID (default export)
 * ═══════════════════════════════════════════════════════════════════════════ */

type PortfolioProps = {
  /**
   * Optional injection point: pass a server-fetched list (e.g. from a
   * CMS) to override the local mock data without editing this file.
   */
  projects?: PortfolioProject[];
};

export default function Portfolio({
  projects = portfolioProjects,
}: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "All">(
    "All",
  );

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section aria-label="Project portfolio">
      {/* ── Category filter toolbar ────────────────────────────────────── */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-3"
      >
        {filterOptions.map((option) => {
          const active = activeFilter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setActiveFilter(option)}
              aria-pressed={active}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-brand-950 text-white"
                  : "border border-slate-300 bg-white text-slate-600 hover:border-brand-950 hover:text-brand-950"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* ── Responsive card grid: 1 → 2 → 3 columns ────────────────────── */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </div>

      {/* ── Empty state — future-proofing for sparse real data ────────── */}
      {visibleProjects.length === 0 && (
        <p className="mt-12 rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
          No projects in this category yet. Check back soon.
        </p>
      )}
    </section>
  );
}
