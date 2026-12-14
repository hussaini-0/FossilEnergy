import SiteHeader from "./SiteHeader";
import ChatWidget from "@/components/ChatWidget";

/** A Fossil Group page that exists in the menu but has no content yet: header, title and footer only. */
export default function EmptyPage({ title }: { title: string }) {
  return (
    <div className="gpg site-page">
      <SiteHeader current={title} />
      <div className="gpg-top-a">
        <div className="gp-wrap gpg-intro-a">
          <p className="gpg-eyebrow-a">Fossil Group</p>
          <h1>{title}</h1>
        </div>
      </div>
      <main id="main" className="site-page-body" aria-label={title} />
      <footer className="gpg-foot">
        <div className="gp-wrap">
          <img src="/images/fossil-logo.png" alt="Fossil" width={96} height={31} />
          <nav aria-label="Footer">
            <a href="/">Home</a>
            <a href="/admin">Back office</a>
          </nav>
          <small>© {new Date().getFullYear()} Fossil Group</small>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
