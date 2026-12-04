import type { Metadata } from "next"; import PortfolioGrid from "@/components/PortfolioGrid";
export const metadata: Metadata = { title: "Portfolio" };
export default function Portfolio() { return <div className="mx-auto max-w-6xl px-4 py-12"><h1 className="mb-6 text-4xl font-bold">Portfolio</h1><PortfolioGrid /></div>; }
