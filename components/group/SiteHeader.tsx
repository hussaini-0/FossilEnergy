"use client";
/** Fossil Group site header (Option A): logo and a menu whose buttons scroll to sections of the one-page site. */
export type SiteNavItem = { label: string; target: string };

export const SITE_NAV: SiteNavItem[] = [
  { label: "Home", target: "home" },
  { label: "Our companies", target: "companies" },
];

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
}

export default function SiteHeader({ current }: { current?: string }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=Inter:wght@400;500;600&display=swap"
        precedence="default"
      />
      <header className="ha-header">
        <a
          href="#home"
          className="ha-logo"
          aria-label="Fossil Group, back to top"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          <img src="/images/fossil-logo.png" alt="Fossil" width={140} height={45} />
        </a>
        <nav className="ha-nav" aria-label="Main">
          {SITE_NAV.map((n) => (
            <a
              key={n.label}
              href={`#${n.target}`}
              aria-current={n.label === current ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(n.target);
              }}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
