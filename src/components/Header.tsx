"use client";
import Link from "next/link"; import Image from "next/image"; import { useState } from "react"; import { Menu, X } from "lucide-react";
import { nav } from "@/config/site";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (<header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
      <Link href="/" aria-label="Visionary Multiconcept home"><Image src="/logo.png" alt="Visionary Multiconcept" width={150} height={57} priority /></Link>
      <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
        {nav.map(([l, h]) => <Link key={h} href={h} className="font-medium hover:text-brand-red">{l}</Link>)}
        <Link href="/order" className="rounded bg-brand-red px-4 py-2 font-semibold text-white hover:bg-brand-ink">Get a Quote</Link>
      </nav>
      <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav aria-label="Mobile" className="flex flex-col gap-1 border-t px-4 pb-4 md:hidden">
      {[...nav, ["Get a Quote", "/order"] as const].map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="py-3 font-medium">{l}</Link>)}</nav>}
  </header>);
}
