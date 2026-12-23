"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SiteHeader, { scrollToSection } from "./SiteHeader";
import CompaniesPanel from "./CompaniesPanel";
import SiteFooter from "./SiteFooter";
import ChatWidget from "@/components/ChatWidget";
import { companies } from "@/data/groupContent";

/** Fossil Group one-page site (Option A): screen 1 is the hero with an image slider, screen 2 the four companies. */

// Empty slides, labelled until the client sends photos. Add or remove a label to change the number of slides.
const SLIDES = ["Image 1", "Image 2", "Image 3"];
const SLIDE_MS = 6000;

const BUSINESSES = [
  { name: "Fuel stations", company: "fossil-energy" },
  { name: "Oil storage", company: "fossil-energy" },
  { name: "Lubricants", company: "clover" },
  { name: "LPG", company: "quick-gases" },
];

export default function HomeA() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState(companies[0].id);
  const [current, setCurrent] = useState("Home");

  // Autoplay the slider, unless paused or the visitor prefers reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(t);
  }, [paused]);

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

  const go = (d: number) => setSlide((s) => (s + d + SLIDES.length) % SLIDES.length);
  const openCompany = (id: string) => {
    if (companies.some((c) => c.id === id)) setSelected(id);
    scrollToSection("companies");
  };

  return (
    <div className="home-a">
      <SiteHeader current={current} onePage />

      <section
        id="home"
        className="ha-main"
        aria-roledescription="carousel"
        aria-label="Fossil Group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="ha-slides">
          {SLIDES.map((s, i) => (
            <div key={s} aria-hidden={i !== slide} className={i === slide ? "is-active" : undefined}>
              <b>{s}</b>
            </div>
          ))}
        </div>

        <div className="ha-hero">
          <h1>Fuel, lubricants &amp; LPG for Pakistan.</h1>
          <p>One group behind fuel stations, oil storage, Clover lubricants and Quick Gases LPG.</p>
          <button type="button" className="ha-cta" onClick={() => scrollToSection("companies")}>
            Explore our companies <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="ha-controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous image">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div className="ha-dots" role="group" aria-label="Choose image">
            {SLIDES.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-label={`Image ${i + 1} of ${SLIDES.length}`}
                aria-current={i === slide}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label="Next image">
            <ChevronRight size={20} aria-hidden="true" />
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
