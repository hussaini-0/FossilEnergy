import SiteHeader from "./SiteHeader";

/** Fossil Group home page: Option A (Premium). Big light headline over a full-width photo, business strip below. */
const BUSINESSES = [
  { name: "Fuel stations", company: "Fossil Energy", href: "/3d" },
  { name: "Oil storage", company: "Fossil Energy", href: "/3d" },
  { name: "Lubricants", company: "Clover Pakistan", href: "/companies" },
  { name: "LPG", company: "Quick Gases", href: "/companies" },
];

export default function HomeA() {
  return (
    <div className="home-a">
      <SiteHeader />
      <main id="main" className="ha-main">
        <div className="ha-photo" role="img" aria-label="Background photo placeholder">
          <span>Picture 1 (background)</span>
        </div>
        <div className="ha-shade" aria-hidden="true" />
        <div className="ha-hero">
          <h1>Fuel, lubricants &amp; LPG for Pakistan.</h1>
          <p>One group behind fuel stations, oil storage, Clover lubricants and Quick Gases LPG.</p>
        </div>
        <nav className="ha-strip" aria-label="Our businesses">
          {BUSINESSES.map((b) => (
            <a key={b.name} href={b.href}>
              <strong>{b.name}</strong>
              <span>{b.company}</span>
            </a>
          ))}
        </nav>
      </main>
    </div>
  );
}
