import type { Metadata } from "next";
import HomeA from "@/components/group/HomeA";
import "./group.css";
import "./group-pages.css";
import "./site-a.css";
import "./home-a.css";

export const metadata: Metadata = {
  title: "Fossil Group | Fuel, lubricants & LPG for Pakistan",
  description:
    "Fossil Group: Fossil Energy, Clover Pakistan and Quick Gases. Fuel stations, oil storage, lubricants and LPG across Pakistan.",
};

export default function Page() {
  return <HomeA />;
}
