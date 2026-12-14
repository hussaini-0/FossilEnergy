import type { Metadata } from "next";
import EmptyPage from "@/components/group/EmptyPage";
import "../group.css";
import "../group-pages.css";
import "../site-a.css";

export const metadata: Metadata = { title: "News & media | Fossil Group" };

export default function Page() {
  return <EmptyPage title="News & media" />;
}
