import type { Metadata } from "next"; import { site, TBC } from "@/config/site"; import { waLink } from "@/lib/whatsapp";
export const metadata: Metadata = { title: "Contact Us" };
export default function Contact() {
  const rows = [["Business", site.name], ["Registration No.", site.registration], ["Location", site.location], ["WhatsApp", site.whatsappLocal], ["Email", site.email ?? TBC], ["Other phones", site.otherPhones.join(", ") || TBC], ["Street address", site.streetAddress ?? TBC], ["Social media", TBC]];
  return (<div className="mx-auto max-w-3xl px-4 py-12"><h1 className="text-4xl font-bold">Contact Us</h1><dl className="mt-6 divide-y">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-3"><dt className="font-semibold">{k}</dt><dd className={v === TBC ? "text-gray-500" : ""}>{v}</dd></div>)}</dl>
    <a href={waLink(`Hello ${site.name}, I would like to speak with someone about a project.`)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded bg-brand-olive px-6 py-3 font-semibold text-white">Chat with us on WhatsApp</a></div>);
}
