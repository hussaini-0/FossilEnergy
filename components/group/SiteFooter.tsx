import {
  Briefcase,
  Fuel,
  Gavel,
  IdCard,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  ReceiptText,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { group } from "@/data/groupContent";
import { company } from "@/data/fossilContent";

/** Fossil Group site footer (modelled on large group-company footers): a quick-links row with icons,
 *  link columns and contact details, on a dark background. Links go to real pages: the group pages,
 *  or the Fossil Energy site (/3d/...) where it already has the content. */
const QUICK_LINKS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Tenders", href: "/tenders", icon: Gavel },
  { label: "Whistleblowing", href: "/whistleblowing", icon: Megaphone },
  { label: "Fuel prices", href: "/3d/fuel-price", icon: ReceiptText },
  { label: "Investors", href: "/investors", icon: TrendingUp },
  { label: "Careers", href: "/careers", icon: Briefcase },
  { label: "Fossil Energy", href: "/3d", icon: Fuel },
  { label: "Employee login", href: "/admin", icon: IdCard },
];

type Col = { title: string; links: { label: string; href: string; external?: boolean }[] };
const COLUMNS: Col[] = [
  {
    title: "Our Group",
    links: [
      { label: "Group companies", href: "/#companies" },
      { label: "Who we are", href: "/about" },
      { label: "Vision, mission & values", href: "/3d/company-overview" },
      { label: "Board of directors", href: "/3d/board-of-directors" },
      { label: "Management team", href: "/3d/management-team" },
      { label: "Corporate governance", href: "/3d/corporate-governance-framework" },
      { label: "Compliance & risk", href: "/3d/compliance-risk-management" },
      { label: "Head & regional offices", href: "/3d/regional-office" },
    ],
  },
  {
    title: "Fuels",
    links: [
      { label: "Retail fuels", href: "/3d/retail-sales-strategy" },
      { label: "Fuel prices", href: "/3d/fuel-price" },
      { label: "Oil storage", href: "/3d/oil-storages" },
      { label: "Mehmoodkot terminal", href: "/3d/storage-mehmoodkot" },
      { label: "Gatti terminal", href: "/3d/storage-gatti" },
      { label: "Licences", href: "/3d/government-licenses" },
    ],
  },
  {
    title: "Lubricants",
    links: [
      { label: "Lubricants", href: "/3d/lubricants" },
      { label: "RTX lubricants", href: "/3d/rtx-lubricants" },
      { label: "Clover Pakistan", href: "/3d/clover-pakistan-limited" },
      { label: "Clover website", href: "https://www.cloverpk.com", external: true },
    ],
  },
  {
    title: "LPG",
    links: [
      { label: "Residential LPG", href: "/3d/lpg-residential" },
      { label: "Commercial LPG", href: "/3d/lpg-commercial" },
      { label: "Quick Gases", href: "/#companies" },
    ],
  },
  {
    title: "Business Partners",
    links: [
      { label: "Procurement & services", href: "/business-partners" },
      { label: "Become a dealer", href: "/business-partners" },
      { label: "Cartage contractors", href: "/business-partners" },
      { label: "Tenders", href: "/tenders" },
    ],
  },
  {
    title: "Investors",
    links: [
      { label: "Financials", href: "/investors" },
      { label: "Investor relations", href: "/investors" },
      { label: "Notices & announcements", href: "/investors" },
    ],
  },
  {
    title: "Sustainability",
    links: [
      { label: "Health, safety & environment", href: "/3d/health-safety-environment" },
      { label: "Quality assurance", href: "/sustainability" },
      { label: "CSR", href: "/sustainability" },
    ],
  },
  {
    title: "Media",
    links: [
      { label: "Press releases", href: "/news" },
      { label: "Awards & recognition", href: "/news" },
      { label: "In the media", href: "/news" },
    ],
  },
  {
    title: "Careers",
    links: [
      { label: "Life at Fossil", href: "/careers" },
      { label: "Opportunities", href: "/careers" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="sf">
      <div className="sf-wrap">
        <section className="sf-quick" aria-labelledby="sf-quick-title">
          <h2 id="sf-quick-title">Quick links</h2>
          <ul>
            {QUICK_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href}>
                  <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="sf-cols">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="sf-contact">
          <div>
            <h3>Head office</h3>
            <p>
              <MapPin size={16} aria-hidden="true" />
              <span>{group.address}</span>
            </p>
          </div>
          <div>
            <h3>Call us</h3>
            {company.phones.map((p) => (
              <p key={p.href}>
                <Phone size={16} aria-hidden="true" />
                <a href={p.href}>{p.label}</a>
              </p>
            ))}
          </div>
          <div>
            <h3>Email</h3>
            <p>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${group.email}`}>{group.email}</a>
            </p>
          </div>
        </div>

        <div className="sf-bottom">
          <a href="/" className="sf-logo" aria-label="Fossil Group home">
            <img src="/images/fossil-logo.png" alt="Fossil" width={110} height={35} />
          </a>
          <small>© {new Date().getFullYear()} Fossil Group. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
