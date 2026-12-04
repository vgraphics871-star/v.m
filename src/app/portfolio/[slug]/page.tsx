import type { Metadata } from "next"; import Image from "next/image"; import Link from "next/link"; import { notFound } from "next/navigation"; import { projects } from "@/config/portfolio"; import { enquiryLink } from "@/lib/whatsapp";
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));
export const generateMetadata = ({ params }: { params: { slug: string } }): Metadata => ({ title: projects.find(p => p.slug === params.slug)?.title ?? "Project" });
export default function Project({ params }: { params: { slug: string } }) {
  const p = projects.find(x => x.slug === params.slug); if (!p) notFound();
  return (<div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2"><div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-gray-100"><Image src={p.image} alt={p.title} fill priority sizes="(min-width:768px) 50vw,100vw" className="object-cover" /></div>
    <div><Link href="/portfolio" className="text-sm text-brand-red underline">&larr; All projects</Link><p className="mt-4 text-xs font-semibold uppercase text-brand-olive">{p.category}</p><h1 className="text-3xl font-bold">{p.title}</h1><p className="mt-3 text-gray-700">{p.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3 font-semibold"><Link href={`/order?service=${encodeURIComponent(p.service)}&desc=${encodeURIComponent("Similar to: " + p.title)}`} className="rounded bg-brand-red px-5 py-3 text-white">Order something similar</Link><a href={enquiryLink(`a project like "${p.title}"`)} target="_blank" rel="noopener noreferrer" className="rounded border border-brand-olive px-5 py-3 text-brand-olive">Ask on WhatsApp</a></div></div></div>);
}
