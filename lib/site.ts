/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Single source of truth for company identity and navigation.
 *  Update contact details here once and they propagate to the Navbar,
 *  Footer, Contact page and SEO metadata automatically.
 *
 *  TODO (client hand-off checklist):
 *    - Replace `phone`, `email`, `url` and `rcNumber` with real values.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Gas Contracting Company Nigeria Limited",
  shortName: "Gas Contracting Co.",
  tagline: "Engineering Nigeria’s Critical Infrastructure",
  description:
    "Gas Contracting Company Nigeria Limited delivers sustainable, high-quality infrastructure and engineering solutions — civil works, dam rehabilitation, dredging, project management and procurement — that drive economic growth and community development across Nigeria.",

  /* Registered head office (provided by client). */
  address: "59 Sani Zangon Daura Estate, Kado, Abuja, Nigeria",

  /* TODO: placeholders — swap in verified contact details. */
  phone: "+234 (0) 800 000 0000",
  email: "info@gascontractingng.com",
  url: "https://www.gascontractingng.com",
  rcNumber: "RC 0000000",
} as const;

/** Primary navigation — shared by Navbar (desktop + mobile) and Footer. */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
