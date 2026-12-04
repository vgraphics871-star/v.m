"use client";
import { useState } from "react"; import { services } from "@/config/services"; import { site } from "@/config/site";
import { orderMessage, validate, waLink, type OrderData } from "@/lib/whatsapp";
const blank: OrderData = { requestType: "Quotation Request", name: "", company: "", phone: "", email: "", category: "", service: "", description: "", quantity: "1", deadline: "", budget: "", delivery: "", notes: "", hasFile: false };
const inp = "mt-1 w-full rounded border border-gray-300 px-3 py-2";
type Errs = ReturnType<typeof validate>;
function F({ k, label, err, children }: { k: keyof OrderData; label: string; err: Errs; children: React.ReactNode }) {
  return <div><label className="text-sm font-medium" htmlFor={k}>{label}</label>{children}{err[k] && <p role="alert" className="mt-1 text-sm text-brand-red">{err[k]}</p>}</div>;
}
export default function OrderForm({ initial }: { initial?: Partial<OrderData> }) {
  const [d, setD] = useState<OrderData>({ ...blank, ...initial }); const [err, setErr] = useState<Errs>({}); const [link, setLink] = useState("");
  const set = (k: keyof OrderData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setD({ ...d, [k]: e.target.value, ...(k === "category" ? { service: "" } : {}) });
  const items = services.find(s => s.title === d.category)?.items ?? [];
  function submit(e: React.FormEvent) {
    e.preventDefault(); const v = validate(d); setErr(v); if (Object.keys(v).length) return;
    const l = waLink(orderMessage(d)); setLink(l); window.open(l, "_blank", "noopener");
  }
  return (<form onSubmit={submit} noValidate className="grid gap-4">
    <fieldset className="flex flex-wrap gap-4"><legend className="text-sm font-medium">What would you like to do?</legend>
      {["Quotation Request", "Order", "General Enquiry"].map(t => <label key={t} className="flex items-center gap-2"><input type="radio" name="rt" checked={d.requestType === t} onChange={() => setD({ ...d, requestType: t })} />{t}</label>)}</fieldset>
    <div className="grid gap-4 sm:grid-cols-2">
      <F err={err} k="name" label="Full name *"><input id="name" className={inp} value={d.name} onChange={set("name")} autoComplete="name" /></F>
      <F err={err} k="company" label="Company or organisation (optional)"><input id="company" className={inp} value={d.company} onChange={set("company")} /></F>
      <F err={err} k="phone" label="Phone number *"><input id="phone" type="tel" className={inp} value={d.phone} onChange={set("phone")} autoComplete="tel" /></F>
      <F err={err} k="email" label="Email address (optional)"><input id="email" type="email" className={inp} value={d.email} onChange={set("email")} /></F>
      <F err={err} k="category" label="Service category *"><select id="category" className={inp} value={d.category} onChange={set("category")}><option value="">Select...</option>{services.map(s => <option key={s.id}>{s.title}</option>)}</select></F>
      <F err={err} k="service" label="Specific service *"><select id="service" className={inp} value={d.service} onChange={set("service")} disabled={!items.length}><option value="">Select...</option>{items.map(i => <option key={i}>{i}</option>)}</select></F>
      <F err={err} k="quantity" label="Quantity *"><input id="quantity" inputMode="numeric" className={inp} value={d.quantity} onChange={set("quantity")} /></F>
      <F err={err} k="deadline" label="Preferred delivery deadline *"><input id="deadline" type="date" className={inp} value={d.deadline} onChange={set("deadline")} /></F>
      <F err={err} k="budget" label="Budget range (optional)"><input id="budget" className={inp} value={d.budget} onChange={set("budget")} placeholder="e.g. NGN 50,000 - 100,000" /></F>
      <F err={err} k="delivery" label="Delivery or collection *"><select id="delivery" className={inp} value={d.delivery} onChange={set("delivery")}><option value="">Select...</option><option>Delivery</option><option>Collection</option></select></F></div>
    <F err={err} k="description" label="Project description *"><textarea id="description" rows={4} className={inp} value={d.description} onChange={set("description")} /></F>
    <F err={err} k="notes" label="Additional instructions"><textarea id="notes" rows={2} className={inp} value={d.notes} onChange={set("notes")} /></F>
    <div><label className="text-sm font-medium" htmlFor="file">Reference file (optional)</label>
      <input id="file" type="file" className={inp} onChange={e => setD({ ...d, hasFile: !!e.target.files?.length })} />
      <p className="mt-1 text-sm text-gray-600">Files cannot be sent through the WhatsApp link. After WhatsApp opens, attach the file in the chat yourself.</p></div>
    <button className="rounded bg-brand-red px-6 py-3 font-semibold text-white hover:bg-brand-ink">Continue to WhatsApp</button>
    {link && <div role="status" className="rounded border-2 border-brand-olive p-4"><p className="font-semibold">Almost done: your request has NOT been sent yet.</p>
      <p className="mt-1 text-sm">WhatsApp should open with your details filled in. Press <b>Send</b> in WhatsApp to submit it to {site.name}. {d.hasFile && "Remember to attach your file in the chat."}</p>
      <a href={link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-brand-red underline">WhatsApp did not open? Tap here</a></div>}
  </form>);
}
