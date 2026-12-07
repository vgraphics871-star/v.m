import type { Metadata } from "next"; import { testimonials } from "@/config/testimonials"; import TestimonialCard from "@/components/TestimonialCard";
export const metadata: Metadata = { title: "Testimonials" };
export default function T() {
  return (<div className="mx-auto max-w-6xl px-4 py-12"><h1 className="text-4xl font-bold">Testimonials</h1><p className="mt-3 max-w-2xl text-gray-600">What clients and partners say about working with {`Visionary Multiconcept`}.</p>
    <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{testimonials.map(t => <TestimonialCard key={t.name} t={t} />)}</div></div>);
}
