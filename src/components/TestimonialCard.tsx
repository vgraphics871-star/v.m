import type { Testimonial } from "@/config/testimonials";
export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-lg border-t-4 border-brand-olive bg-white p-6 shadow-sm">
      <span aria-hidden="true" className="text-5xl font-extrabold leading-none text-brand-red">&ldquo;</span>
      <blockquote className="mt-1 flex-1 text-gray-700">{t.quote}</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t pt-4">
        <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-ink font-bold text-white">{t.initials}</span>
        <span><b className="block">{t.name}</b><span className="block text-sm text-gray-600">{t.role}</span><span className="block text-xs text-gray-500">{t.location}</span></span>
      </figcaption>
    </figure>
  );
}
