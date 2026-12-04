import type { Metadata } from "next"; import { testimonials } from "@/config/testimonials";
export const metadata: Metadata = { title: "Testimonials" };
export default function T() {
  return (<div className="mx-auto max-w-6xl px-4 py-12"><h1 className="text-4xl font-bold">Testimonials</h1><div className="mt-8 grid gap-5 sm:grid-cols-2">
    {testimonials.map(t => <figure key={t.name} className="rounded-lg border p-6">{t.approved && t.quote ? <blockquote className="italic">&ldquo;{t.quote}&rdquo;</blockquote> : <p className="rounded bg-gray-100 p-3 text-sm text-gray-600">Testimonial awaiting approval.</p>}
      <figcaption className="mt-4"><b>{t.name}</b><br /><span className="text-sm text-gray-600">{t.role}</span></figcaption></figure>)}</div></div>);
}
