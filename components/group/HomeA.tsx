"use client";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import SiteHeader, { scrollToSection } from "./SiteHeader";
import CompaniesPanel from "./CompaniesPanel";
import SiteFooter from "./SiteFooter";
import ChatWidget from "@/components/ChatWidget";
import { companies } from "@/data/groupContent";

/** Fossil Group one-page site (Option A): screen 1 is the hero, screen 2 the four companies. */

const BUSINESSES = [
  { name: "Fuel stations", company: "fossil-energy" },
  { name: "Oil storage", company: "fossil-energy" },
  { name: "Lubricants", company: "clover" },
  { name: "LPG", company: "quick-gases" },
];

export default function HomeA() {
  const [selected, setSelected] = useState(companies[0].id);
  const [current, setCurrent] = useState("Home");

  // Highlight the menu item for the screen in view.
  useEffect(() => {
    const home = document.getElementById("home");
    if (!home) return;
    const io = new IntersectionObserver(([e]) => setCurrent(e.isIntersecting ? "Home" : "Our companies"), {
      threshold: 0.4,
    });
    io.observe(home);
    return () => io.disconnect();
  }, []);

  // Arriving from another page via /#companies: the browser's own jump is lost while the page loads, so scroll once ready.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id || !document.getElementById(id)) return;
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
      if (id === "companies") setCurrent("Our companies");
    }, 50);
    return () => window.clearTimeout(t);
  }, []);

  const openCompany = (id: string) => {
    if (companies.some((c) => c.id === id)) setSelected(id);
    scrollToSection("companies");
  };

  return (
    <div className="home-a">
      <SiteHeader current={current} onePage />

      <section id="home" className="ha-main" aria-label="Fossil Group">
        <div className="ha-hero">
          <h1>Fuel, lubricants &amp; LPG for Pakistan.</h1>
          <p>One group behind fuel stations, oil storage, Clover lubricants and Quick Gases LPG.</p>
          <button type="button" className="ha-cta" onClick={() => scrollToSection("companies")}>
            Explore our companies <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <nav className="ha-strip" aria-label="Our businesses">
          {BUSINESSES.map((b) => {
            const c = companies.find((x) => x.id === b.company);
            return (
              <button key={b.name} type="button" onClick={() => openCompany(b.company)}>
                <strong>{b.name}</strong>
                <span>{c?.name ?? ""}</span>
              </button>
            );
          })}
        </nav>
      </section>

      <section id="companies" className="gpg ha-companies" aria-labelledby="companies-title">
        <div className="gpg-top-a">
          <div className="gp-wrap gpg-intro-a">
            <p className="gpg-eyebrow-a">The group</p>
            <h2 id="companies-title">Four companies. One energy partner.</h2>
            <p className="gpg-sub-a">Fuel retail and storage, lubricants and LPG. Choose a company to see what it does.</p>
          </div>
        </div>
        <div className="gpg-main">
          <div className="gp-wrap">
            <CompaniesPanel selected={selected} onSelect={setSelected} />
          </div>
        </div>
      </section>

      <SiteFooter />

      <ChatWidget />
    </div>
  );
}
