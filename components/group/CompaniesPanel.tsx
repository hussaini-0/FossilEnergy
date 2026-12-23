"use client";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { companies } from "@/data/groupContent";

/** The four group companies: a list to pick from and the chosen company's details. Selection is controlled by the parent. */
export default function CompaniesPanel({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const c = companies.find((x) => x.id === selected) ?? companies[0];
  return (
    <div className="gpg-companies">
      <div className="gpg-company-list" role="tablist" aria-label="Group companies">
        {companies.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === c.id} onClick={() => onSelect(x.id)}>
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
        <div className="gpg-company-media"><b>Image {companies.indexOf(c) + 1}</b></div>
        <div className="gpg-company-body">
          <p className="gp-eyebrow">{c.sector}</p>
          <h2>{c.name}</h2>
          <p className="gpg-lead">{c.tagline}</p>
          <p>{c.overview}</p>
          {c.facts.length > 0 && (
            <ul>
              {c.facts.map((f) => (
                <li key={f}>
                  <BadgeCheck size={16} /> {f}
                </li>
              ))}
            </ul>
          )}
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
              <span className="gp-btn ghost is-disabled">Website coming soon</span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
