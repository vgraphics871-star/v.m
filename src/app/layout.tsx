import type { Metadata } from "next"; import "./globals.css"; import Header from "@/components/Header"; import Footer from "@/components/Footer"; import FloatingWhatsApp from "@/components/FloatingWhatsApp"; import { site } from "@/config/site";
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: `${site.name} | Creative Design, Branding, Printing & Signage`, template: `%s | ${site.name}` },
  description: "Creative design, professional branding, quality printing, signage and production solutions in Abeokuta, Ogun State, Nigeria.", openGraph: { title: site.name, description: site.tagline, images: ["/logo.png"] } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Header /><main id="main">{children}</main><Footer /><FloatingWhatsApp /></body></html>;
}
