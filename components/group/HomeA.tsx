/** Fossil Group home page: Option A (Premium). Big light headline over a full-width photo, business strip below. */
const NAV = [
  { label: "About us", href: "/companies" },
  { label: "Our companies", href: "/companies" },
  { label: "Sustainability", href: "#" },
  { label: "Investors", href: "#" },
  { label: "News & media", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Contact us", href: "/contact" },
];

const BUSINESSES = [
  { name: "Fuel stations", company: "Fossil Energy", href: "/3d" },
  { name: "Oil storage", company: "Fossil Energy", href: "/3d" },
  { name: "Lubricants", company: "Clover Pakistan", href: "/companies" },
  { name: "LPG", company: "Quick Gases", href: "/companies" },
];

export default function HomeA() {
  return (
    <div className="home-a">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=Inter:wght@400;500&display=swap"
        precedence="default"
      />
      <header className="ha-header">
        <a href="/" className="ha-logo" aria-label="Fossil Group home">
          <img src="/images/fossil-logo.png" alt="Fossil" width={140} height={45} />
        </a>
        <nav className="ha-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.label} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>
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
