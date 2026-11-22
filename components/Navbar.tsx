"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = ["Properties", "Services", "How it works", "Reviews"];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "bg-white/90 shadow-sm backdrop-blur" : ""}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#" className={`text-xl font-extrabold ${scrolled ? "text-ink" : "text-white"}`}>
          Rera<span className="text-gold">House</span>
        </a>
        <ul className={`hidden gap-8 text-sm font-medium md:flex ${scrolled ? "text-ink" : "text-white/90"}`}>
          {links.map((l) => (<li key={l}><a href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="hover:text-gold">{l}</a></li>))}
        </ul>
        <a href="#contact" className="hidden rounded-full bg-gold px-5 py-2 text-sm font-bold text-ink hover:brightness-110 md:block">List your property</a>
        <button onClick={() => setOpen(!open)} className={`md:hidden ${scrolled ? "text-ink" : "text-white"}`} aria-label="Menu">☰</button>
      </nav>
      {open && (
        <div className="space-y-3 bg-white px-5 pb-5 md:hidden">
          {links.map((l) => (<a key={l} onClick={() => setOpen(false)} href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="block py-1 font-medium">{l}</a>))}
        </div>
      )}
    </header>
  );
}
