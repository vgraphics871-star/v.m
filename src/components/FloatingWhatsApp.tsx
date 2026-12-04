import { MessageCircle } from "lucide-react"; import { waLink } from "@/lib/whatsapp"; import { site } from "@/config/site";
export default function FloatingWhatsApp() {
  return <a href={waLink(`Hello ${site.name}, I would like to make an enquiry.`)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
    className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-brand-olive px-4 py-3 font-semibold text-white shadow-lg hover:bg-brand-ink"><MessageCircle size={22} /><span className="hidden sm:inline">WhatsApp</span></a>;
}
