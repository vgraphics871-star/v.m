import type { Metadata } from "next"; import type { ReactNode } from "react"; import { site } from "@/config/site"; import { waLink } from "@/lib/whatsapp";
export const metadata: Metadata = { title: "Contact Us" };
export default function Contact() {
  const link = "font-medium text-brand-red underline";
  const rows: [string, ReactNode][] = [
    ["Business", site.name], ["Registration No.", site.registration], ["Location", site.location],
    ["WhatsApp", <a key="w" href={`https://wa.me/${site.whatsappIntl}`} target="_blank" rel="noopener noreferrer" className={link}>{site.whatsappDisplay}</a>],
    ["Email", <a key="e" href={`mailto:${site.email}`} className={link}>{site.email}</a>],
    ...site.social.map(s => [s.platform, s.handle] as [string, ReactNode]),
  ];
  return (<div className="mx-auto max-w-3xl px-4 py-12"><h1 className="text-4xl font-bold">Contact Us</h1><dl className="mt-6 divide-y">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-3"><dt className="font-semibold">{k}</dt><dd className="text-right break-all">{v}</dd></div>)}</dl>
    <a href={waLink(`Hello ${site.name}, I would like to speak with someone about a project.`)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded bg-brand-olive px-6 py-3 font-semibold text-white">Chat with us on WhatsApp</a></div>);
}
