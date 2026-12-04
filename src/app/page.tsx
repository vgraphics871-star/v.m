import Link from "next/link"; import { services, associatedBrand } from "@/config/services"; import { projects } from "@/config/portfolio"; import ProjectCard from "@/components/ProjectCard";
const why = ["Design and production under one roof", "Branding that works on paper, in print and on your premises", "Clear quotes and fast WhatsApp communication", "Based in Abeokuta, Ogun State"];
export default function Home() {
  return (<>
    <section className="bg-brand-ink text-white"><div className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Creative Ideas. Exceptional Branding. <span className="text-white/70">Lasting Impressions.</span></h1>
      <p className="mt-5 max-w-2xl text-lg text-white/85">We bring ideas to life through creative design, professional branding, quality printing and production solutions that help businesses and organisations communicate with confidence.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/services" className="rounded bg-brand-red px-6 py-3 font-semibold hover:bg-white hover:text-brand-ink">Explore Our Services</Link><Link href="/order" className="rounded border-2 border-white px-6 py-3 font-semibold hover:bg-white hover:text-brand-ink">Start a Project</Link></div></div></section>
    <section className="mx-auto max-w-6xl px-4 pt-14"><h2 className="text-3xl font-bold">What we do</h2><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(s => <div key={s.id} className="rounded-lg border-t-4 border-brand-olive bg-white p-5 shadow-sm"><h3 className="font-bold">{s.title}</h3><p className="mt-2 text-sm text-gray-600">{s.items.slice(0, 3).join(", ")} and more.</p></div>)}</div></section>
    <section className="mx-auto max-w-6xl px-4 pt-14"><div className="flex items-end justify-between"><h2 className="text-3xl font-bold">Featured projects</h2><Link href="/portfolio" className="font-semibold text-brand-red underline">View all</Link></div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{projects.slice(0, 4).map(p => <ProjectCard key={p.slug} p={p} />)}</div></section>
    <section className="mx-auto max-w-6xl px-4 pt-14"><h2 className="text-3xl font-bold">Why choose us</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2">{why.map(w => <li key={w} className="rounded bg-gray-50 p-4 font-medium">{w}</li>)}</ul>
      <p className="mt-6 text-sm text-gray-600">Associated brand: <b>{associatedBrand.name}</b>. {associatedBrand.note}</p></section>
    <section className="mx-auto mt-14 max-w-6xl rounded-lg bg-brand-red px-6 py-12 text-center text-white"><h2 className="text-3xl font-bold">Have a project in mind?</h2><p className="mt-2">Tell us what you need and get a quotation on WhatsApp.</p><Link href="/order" className="mt-6 inline-block rounded bg-white px-6 py-3 font-semibold text-brand-red">Request a Quote</Link></section></>);
}
