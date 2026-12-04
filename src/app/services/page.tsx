import type { Metadata } from "next"; import Link from "next/link"; import { services } from "@/config/services"; import { enquiryLink } from "@/lib/whatsapp";
export const metadata: Metadata = { title: "Services" };
export default function Services() {
  return (<div className="mx-auto max-w-6xl px-4 py-12"><h1 className="text-4xl font-bold">Our Services</h1><div className="mt-8 grid gap-6 md:grid-cols-2">
    {services.map(s => <section key={s.id} className="rounded-lg border p-6"><h2 className="text-xl font-bold text-brand-red">{s.title}</h2><ul className="mt-3 list-disc pl-5 text-gray-700">{s.items.map(i => <li key={i}>{i}</li>)}</ul>
      <div className="mt-4 flex gap-3 text-sm font-semibold"><Link href={`/order?category=${encodeURIComponent(s.title)}`} className="rounded bg-brand-red px-4 py-2 text-white">Request a quote</Link><a href={enquiryLink(s.title)} target="_blank" rel="noopener noreferrer" className="rounded border border-brand-olive px-4 py-2 text-brand-olive">Quick enquiry</a></div></section>)}</div></div>);
}
