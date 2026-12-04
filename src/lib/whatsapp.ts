import { site } from "@/config/site";
export const waLink = (text: string) => `https://wa.me/${site.whatsappIntl}?text=${encodeURIComponent(text)}`;
export const enquiryLink = (topic: string) => waLink(`Hello ${site.name}, I would like to enquire about: ${topic}`);
export type OrderData = Record<"requestType"|"name"|"company"|"phone"|"email"|"category"|"service"|"description"|"quantity"|"deadline"|"budget"|"delivery"|"notes", string> & { hasFile: boolean };
export function orderMessage(d: OrderData) {
  const l = (k: string, v: string) => (v ? `*${k}:* ${v}\n` : "");
  return `*NEW ${d.requestType.toUpperCase()} - ${site.name}*\n\n` + l("Name", d.name) + l("Company", d.company) + l("Phone", d.phone) + l("Email", d.email) +
    l("Category", d.category) + l("Service", d.service) + l("Description", d.description) + l("Quantity", d.quantity) + l("Deadline", d.deadline) +
    l("Budget", d.budget) + l("Delivery/Collection", d.delivery) + l("Notes", d.notes) + (d.hasFile ? "\n_I have a file to share. I will attach it in this chat._" : "");
}
export function validate(d: OrderData) {
  const e: Partial<Record<keyof OrderData, string>> = {};
  if (d.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^(\+?234|0)[789]\d{9}$/.test(d.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a valid Nigerian phone number.";
  if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Enter a valid email address.";
  if (!d.category) e.category = "Choose a service category.";
  if (!d.service) e.service = "Choose a specific service.";
  if (d.description.trim().length < 10) e.description = "Describe your project (at least 10 characters).";
  if (!/^[1-9]\d*$/.test(d.quantity.trim())) e.quantity = "Enter a quantity of 1 or more.";
  if (!d.deadline) e.deadline = "Choose a preferred deadline.";
  if (!d.delivery) e.delivery = "Choose delivery or collection.";
  return e;
}
