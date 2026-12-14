"use client";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import SiteHeader, { type SiteNavLabel } from "./SiteHeader";
import ChatWidget from "@/components/ChatWidget";
import { companies } from "@/data/groupContent";
import { SECTIONS, sectionHref, type Design, type Section } from "@/data/designs";

const INTRO: Record<Section, { eyebrow: string; title: [string, string]; sub: string }> = {
  companies: {
    eyebrow: "THE GROUP",
    title: ["Four companies.", "One energy partner."],
    sub: "Fuel retail and storage, lubricants and LPG. Choose a company to see what it does.",
  },
};

/* ───────── Companies: list + detail ───────── */
function CompaniesSection() {
  const [id, setId] = useState(companies[0].id);
  const c = companies.find((x) => x.id === id)!;
  return (
    <div className="gpg-companies">
      <div className="gpg-company-list" role="tablist" aria-label="Group companies">
        {companies.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)}>
            <b>{x.short}</b>
            <span>
              {x.name}
              <small>{x.sector}</small>
            </span>
            <ArrowRight size={16} />
          </button>
        ))}
      </div>
      <article className={`gpg-company ${c.pending ? "pending" : ""}`} role="tabpanel" aria-label={c.name}>
        <div className="gpg-company-media">{c.image ? <img src={c.image} alt="" /> : <b>{c.short}</b>}</div>
        <div className="gpg-company-body">
          <p className="gp-eyebrow">{c.sector}</p>
          <h2>{c.name}</h2>
          <p className="gpg-lead">{c.tagline}</p>
          <p>{c.overview}</p>
          <ul>
            {c.facts.map((f) => (
              <li key={f}>
                <BadgeCheck size={16} /> {f}
              </li>
            ))}
          </ul>
          <div className="gp-actions">
            {c.internal?.map((l) => (
              <a key={l.href} className="gp-btn" href={l.href}>
                {l.label} <ArrowRight size={16} />
              </a>
            ))}
            {c.url ? (
              <a className="gp-btn ghost" href={c.url} target="_blank" rel="noopener noreferrer">
                Visit website <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="gp-btn ghost is-disabled">Website link to be added</span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

/** Which header menu item to highlight on each section page. */
const NAV_CURRENT: Partial<Record<Section, SiteNavLabel>> = {
  companies: "Our companies",
};

export default function GroupPage({ design, section }: { design: Design; section: Section }) {
  const intro = INTRO[section];
  return (
    <div className={`gpg design-${design}`}>
      <div className="gpg-top-a">
        <SiteHeader current={NAV_CURRENT[section]} />
        <div className="gp-wrap gpg-intro-a">
          <p className="gpg-eyebrow-a">{intro.eyebrow}</p>
          <h1>
            {intro.title[0]} {intro.title[1]}
          </h1>
          <p className="gpg-sub-a">{intro.sub}</p>
        </div>
      </div>
      <main id="main" className="gpg-main tone-light">
        <div className="gp-wrap">
          {section === "companies" && <CompaniesSection />}
        </div>
      </main>
      <footer className="gpg-foot">
        <div className="gp-wrap">
          <a href="/" className="gp-logo">
            <img src="/images/fossil-logo.png" alt="Fossil" width={96} height={31} />
            <span>GROUP</span>
          </a>
          <nav aria-label="Footer">
            {SECTIONS.map((s) => (
              <a key={s.id} href={sectionHref(design, s.id)}>
                {s.label}
              </a>
            ))}
            <a href="/admin">Back office</a>
          </nav>
          <small>© {new Date().getFullYear()} Fossil Group · Design demo</small>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
