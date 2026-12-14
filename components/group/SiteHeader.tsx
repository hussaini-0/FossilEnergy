/** Fossil Group site header (Option A): logo and the group menu. Shared by the home page and the section pages. */
export const SITE_NAV = [
  { label: "About us", href: "/companies" },
  { label: "Our companies", href: "/companies" },
  { label: "Sustainability", href: "#" },
  { label: "Investors", href: "#" },
  { label: "News & media", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Contact us", href: "/contact" },
] as const;

export type SiteNavLabel = (typeof SITE_NAV)[number]["label"];

export default function SiteHeader({ current }: { current?: SiteNavLabel }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=Inter:wght@400;500;600&display=swap"
        precedence="default"
      />
      <header className="ha-header">
        <a href="/" className="ha-logo" aria-label="Fossil Group home">
          <img src="/images/fossil-logo.png" alt="Fossil" width={140} height={45} />
        </a>
        <nav className="ha-nav" aria-label="Main">
          {SITE_NAV.map((n) => (
            <a key={n.label} href={n.href} aria-current={n.label === current ? "page" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
