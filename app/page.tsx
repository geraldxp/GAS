import Hero from "@/components/home/Hero";
import AboutSummary from "@/components/home/AboutSummary";
import ServicesGrid from "@/components/home/ServicesGrid";
import StatsSection from "@/components/home/StatsSection";
import CtaBanner from "@/components/shared/CtaBanner";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  HOME PAGE — Task A
 * ─────────────────────────────────────────────────────────────────────────────
 *  Pure composition: every section lives in its own component under
 *  components/home/, keeping this file a readable table of contents.
 *
 *  Page flow (top → bottom):
 *    1. <Hero />          — high-impact opener with primary CTA
 *    2. <AboutSummary />  — brief "who we are" + differentiators
 *    3. <ServicesGrid />  — the four core service lines (#services anchor)
 *    4. <StatsSection />  — animated impact counters
 *    5. <CtaBanner />     — closing conversion prompt
 *
 *  Metadata: this page intentionally exports none, so it inherits the
 *  site-wide default title from app/layout.tsx.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSummary />
      <ServicesGrid />
      <StatsSection />
      <CtaBanner />
    </>
  );
}
