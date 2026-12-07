import Link from "next/link"; import { site, nav } from "@/config/site";
export default function Footer() {
  return (<footer className="mt-16 bg-brand-ink text-white"><div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
    <div><p className="text-lg font-bold">{site.name}</p><p className="mt-2 text-sm text-white/80">{site.tagline}</p><p className="mt-2 text-sm">Reg. No: {site.registration}</p></div>
    <div><p className="font-semibold">Pages</p><ul className="mt-2 space-y-1 text-sm">{nav.map(([l, h]) => <li key={h}><Link href={h} className="hover:underline">{l}</Link></li>)}<li><Link href="/order" className="hover:underline">Request a Quote</Link></li></ul></div>
    <div className="text-sm"><p className="font-semibold">Contact</p><p className="mt-2">{site.location}</p><p>WhatsApp: <a href={`https://wa.me/${site.whatsappIntl}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{site.whatsappDisplay}</a></p><p>Email: <a href={`mailto:${site.email}`} className="break-all hover:underline">{site.email}</a></p>{site.social.map(x => <p key={x.platform}>{x.platform}: {x.handle}</p>)}</div></div>
    <p className="border-t border-white/20 py-4 text-center text-xs text-white/70">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p></footer>);
}
