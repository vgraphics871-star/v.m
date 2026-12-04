import Link from "next/link"; import Image from "next/image"; import type { Project } from "@/config/portfolio";
export default function ProjectCard({ p }: { p: Project }) {
  return (<Link href={`/portfolio/${p.slug}`} className="group overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-md">
    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100"><Image src={p.image} alt={`${p.title} - ${p.service}`} fill sizes="(min-width:1024px) 25vw,(min-width:640px) 50vw,100vw" className="object-cover transition group-hover:scale-105" />
      {p.placeholder && <span className="absolute left-2 top-2 rounded bg-brand-ink px-2 py-1 text-xs text-white">Placeholder - not our work</span>}</div>
    <div className="p-4"><p className="text-xs font-semibold uppercase text-brand-olive">{p.category}</p><h3 className="mt-1 font-bold">{p.title}</h3><p className="mt-1 text-sm text-gray-600">{p.summary}</p></div></Link>);
}
