"use client";
import { useEffect, useRef } from "react";
import MobileMenu from "@/components/MobileMenu";

/** Fossil Group site header (Option A): logo and the group menu.
 *  On the one-page home, items with a `section` scroll to that screen; elsewhere every item is a normal link. */
export type SiteNavItem = { label: string; href: string; section?: string };

export const SITE_NAV: SiteNavItem[] = [
  { label: "Home", href: "/", section: "home" },
  { label: "About us", href: "/about" },
  { label: "Our companies", href: "/#companies", section: "companies" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Investors", href: "/investors" },
  { label: "News & media", href: "/news" },
  { label: "Careers", href: "/careers" },
  { label: "Contact us", href: "/contact" },
];

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
}

export default function SiteHeader({ current, onePage = false }: { current?: string; onePage?: boolean }) {
  const ref = useRef<HTMLElement>(null);

  // Publish the header's height so in-page scrolling stops right under it, however the header wraps.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () =>
      document.documentElement.style.setProperty("--ha-header", `${Math.ceil(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onItem = (e: React.MouseEvent, item: SiteNavItem) => {
    if (!onePage || !item.section) return;
    e.preventDefault();
    scrollToSection(item.section);
  };

  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=Inter:wght@400;500;600&display=swap"
        precedence="default"
      />
      <header className="ha-header" ref={ref}>
        <a
          href="/"
          className="ha-logo"
          aria-label="Fossil Group home"
          onClick={(e) => onItem(e, SITE_NAV[0])}
        >
          <img src="/images/fossil-logo.png" alt="Fossil" width={140} height={45} />
        </a>
        <nav className="ha-nav" aria-label="Main">
          {SITE_NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              aria-current={n.label === current ? (onePage ? "location" : "page") : undefined}
              onClick={(e) => onItem(e, n)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={SITE_NAV.map((n) => [n.label, n.href] as [string, string])} showVersions={false} />
      </header>
    </>
  );
}
