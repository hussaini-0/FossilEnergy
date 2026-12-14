/** Fossil Group section pages use design "a"; the group home page at / is HomeA. */
export type Design = "a";
export const DESIGNS: { id: Design; name: string }[] = [
  { id: "a", name: "Group" },
];
export const designHref = (d: Design) => (d === "a" ? "/" : `/group/${d}`);

/** Group section pages (currently only Companies, at /companies). */
export type Section = "companies";
export const SECTIONS: { id: Section; label: string }[] = [
  { id: "companies", label: "Companies" },
];
export const sectionHref = (d: Design, s: Section) => (d === "a" ? `/${s}` : `/group/${d}/${s}`);
export const sectionTitle = (s: Section) => SECTIONS.find((x) => x.id === s)?.label ?? "Fossil Group";
