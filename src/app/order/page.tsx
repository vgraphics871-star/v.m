import type { Metadata } from "next"; import OrderForm from "@/components/OrderForm"; import { services } from "@/config/services";
export const metadata: Metadata = { title: "Request a Quote / Place an Order" };
export default function Order({ searchParams }: { searchParams: { category?: string; service?: string; desc?: string } }) {
  const cat = services.find(s => s.title === searchParams.category || s.items.includes(searchParams.service ?? ""));
  const svc = cat?.items.includes(searchParams.service ?? "") ? searchParams.service! : "";
  return (<div className="mx-auto max-w-3xl px-4 py-12"><h1 className="text-4xl font-bold">Request a Quote / Place an Order</h1>
    <p className="mt-2 text-gray-700">Fill in the form and we will open WhatsApp with your details ready. Your request is only sent when you press <b>Send</b> in WhatsApp. No online payment is taken.</p>
    <div className="mt-8"><OrderForm initial={{ category: cat?.title ?? "", service: svc, description: searchParams.desc ?? "" }} /></div></div>);
}
