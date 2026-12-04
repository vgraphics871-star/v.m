"use client";
import { useState } from "react"; import { categories, projects } from "@/config/portfolio"; import ProjectCard from "./ProjectCard";
export default function PortfolioGrid() {
  const [cat, setCat] = useState<string>("All"); const list = cat === "All" ? projects : projects.filter(p => p.category === cat);
  return (<div><div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
    {["All", ...categories].map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-4 py-1.5 text-sm font-medium ${cat === c ? "border-brand-red bg-brand-red text-white" : "hover:border-brand-red"}`}>{c}</button>)}</div>
    {list.length ? <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{list.map(p => <ProjectCard key={p.slug} p={p} />)}</div>
      : <p className="mt-8 rounded border border-dashed p-8 text-center text-gray-600">Projects for this category will be added soon.</p>}</div>);
}
