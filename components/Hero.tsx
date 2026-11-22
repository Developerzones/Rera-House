"use client";
import { useState } from "react";

const tabs = ["Buy", "Rent", "Sell"] as const;
export default function Hero() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Buy");
  return (
    <section className="relative overflow-hidden bg-ink pb-28 pt-36 text-white">
      <div className="absolute -left-24 top-10 h-96 w-96 animate-float rounded-full bg-brand/40 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 animate-float rounded-full bg-gold/30 blur-3xl [animation-delay:2s]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="animate-rise">
          <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold tracking-wide">🛡️ RERA-verified listings only</span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
            Find a home you can <span className="bg-gradient-to-r from-gold to-emerald-300 bg-clip-text text-transparent">trust.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">Buy, sell or rent with owners and renters directly. Verified documents, secure deals and zero surprises.</p>
          <div className="mt-8 rounded-2xl bg-white p-3 text-ink shadow-2xl">
            <div className="mb-3 flex gap-2">
              {tabs.map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-1.5 text-sm font-semibold transition ${tab === t ? "bg-brand text-white" : "bg-mist hover:bg-gray-200"}`}>{t}</button>
              ))}
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input placeholder={tab === "Sell" ? "Property location to list" : "City, locality or project"} className="flex-1 rounded-xl bg-mist px-4 py-3 outline-none focus:ring-2 focus:ring-brand" />
              <select className="rounded-xl bg-mist px-4 py-3 outline-none">
                <option>Apartment</option><option>Villa</option><option>Plot</option><option>Commercial</option>
              </select>
              <button className="rounded-xl bg-ink px-7 py-3 font-bold text-white transition hover:bg-brand">{tab === "Sell" ? "List now" : "Search"}</button>
            </div>
          </div>
        </div>
        <div className="relative hidden h-[460px] lg:block">
          <div className="absolute right-4 top-0 w-72 animate-float rounded-3xl bg-white p-3 text-ink shadow-2xl">
            <div className="h-40 rounded-2xl bg-gradient-to-br from-brand to-emerald-300 text-center text-7xl leading-[10rem]">🏡</div>
            <p className="mt-3 font-bold">3 BHK Garden Villa</p>
            <p className="text-sm text-gray-500">Whitefield · Verified ✔</p>
            <p className="mt-1 font-extrabold text-brand">₹1.85 Cr</p>
          </div>
          <div className="absolute bottom-6 left-0 w-60 animate-float rounded-3xl bg-white p-3 text-ink shadow-2xl [animation-delay:1.5s]">
            <div className="h-28 rounded-2xl bg-gradient-to-br from-gold to-orange-300 text-center text-6xl leading-[7rem]">🏢</div>
            <p className="mt-3 font-bold">2 BHK Apartment</p>
            <p className="font-extrabold text-brand">₹28,000 / mo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
