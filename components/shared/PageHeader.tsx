import FadeIn from "@/components/motion/FadeIn";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <PageHeader /> — dark hero banner for interior pages
 * ─────────────────────────────────────────────────────────────────────────────
 *  Sits underneath the fixed transparent Navbar (hence the generous
 *  top padding) and gives every interior page the same authoritative
 *  navy opening as the Home hero.
 * ─────────────────────────────────────────────────────────────────────────────
 */

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-brand-950 pb-20 pt-40">
      {/* Decorative layers — hidden from assistive tech. */}
      <div aria-hidden className="absolute inset-0 bg-blueprint-grid" />
      <div
        aria-hidden
        className="absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-accent-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent-400">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              {description}
            </p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
