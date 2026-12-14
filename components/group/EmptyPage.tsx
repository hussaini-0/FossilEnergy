import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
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
      <SiteFooter />
      <ChatWidget />
    </div>
  );
}
