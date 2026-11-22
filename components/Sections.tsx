import { Reveal, Counter } from "./Reveal";

const stats = [
  { n: 12000, s: "+", l: "Verified properties" }, { n: 8500, s: "+", l: "Happy families" },
  { n: 45, s: "+", l: "Cities covered" }, { n: 100, s: "%", l: "Document checked" },
];
const props = [
  { e: "🏡", t: "Luxury Villa", p: "₹2.4 Cr", loc: "Whitefield, Bengaluru", tag: "For Sale", d: "4 BHK · 3200 sqft" },
  { e: "🏢", t: "Sea-view Apartment", p: "₹45,000/mo", loc: "Andheri, Mumbai", tag: "For Rent", d: "2 BHK · 1100 sqft" },
  { e: "🏘️", t: "Gated Row House", p: "₹95 Lakh", loc: "Hinjewadi, Pune", tag: "For Sale", d: "3 BHK · 1800 sqft" },
  { e: "🏬", t: "Office Space", p: "₹80,000/mo", loc: "Gurugram", tag: "For Rent", d: "1500 sqft · Furnished" },
];
const services = [
  ["🔐", "Secure Deals", "Escrow-style payment flow and legal checks on every transaction."],
  ["✅", "RERA Verified", "Every listing is matched with its RERA registration number."],
  ["🤝", "Owner Direct", "Connect directly with owners and renters. No hidden brokerage."],
  ["📑", "Paperwork Help", "Rent agreements, sale deeds and KYC handled end to end."],
];
const steps = ["Search or list a property", "Verify documents & visit", "Negotiate directly", "Close the deal securely"];
const reviews = [
  ["Aarav Mehta", "Sold my flat in 3 weeks. Verification gave buyers real confidence."],
  ["Sneha Kulkarni", "Found a rental with a clean agreement and no broker fee. Smooth."],
  ["Rohit Sharma", "As an owner, tenant screening on Rera House saved me so much worry."],
];

export function Stats() {
  return (
    <section className="-mt-14 relative z-10 mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
      {stats.map((x, i) => (
        <Reveal key={x.l} delay={i * 100} className="rounded-2xl bg-white p-6 text-center shadow-xl">
          <p className="text-3xl font-extrabold text-brand"><Counter to={x.n} suffix={x.s} /></p>
          <p className="mt-1 text-sm text-gray-500">{x.l}</p>
        </Reveal>
      ))}
    </section>
  );
}

export function Properties() {
  return (
    <section id="properties" className="mx-auto max-w-7xl px-5 py-24">
      <Reveal><h2 className="text-3xl font-extrabold sm:text-4xl">Featured properties</h2><p className="mt-2 text-gray-500">Hand-picked, verified and ready to move in.</p></Reveal>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {props.map((p, i) => (
          <Reveal key={p.t} delay={i * 100}>
            <div className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-mist to-emerald-100 text-7xl transition group-hover:scale-105">
                {p.e}<span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">{p.tag}</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold">{p.t}</h3>
                <p className="text-sm text-gray-500">📍 {p.loc}</p>
                <p className="text-xs text-gray-400">{p.d}</p>
                <p className="mt-3 text-lg font-extrabold text-brand">{p.p}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-mist py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal><h2 className="text-center text-3xl font-extrabold sm:text-4xl">Why people trust Rera House</h2></Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([i, t, d], k) => (
            <Reveal key={t} delay={k * 100}>
              <div className="h-full rounded-3xl bg-white p-7 transition hover:bg-ink hover:text-white">
                <div className="text-4xl">{i}</div>
                <h3 className="mt-4 text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm opacity-70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-5xl px-5 py-24">
      <Reveal><h2 className="text-center text-3xl font-extrabold sm:text-4xl">How it works</h2></Reveal>
      <div className="mt-12 space-y-6 border-l-4 border-brand/20 pl-8">
        {steps.map((s, i) => (
          <Reveal key={s} delay={i * 120} className="relative">
            <span className="absolute -left-[3.15rem] flex h-10 w-10 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
            <p className="rounded-2xl bg-mist p-5 text-lg font-semibold">{s}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Marquee() {
  const cities = ["Mumbai", "Pune", "Bengaluru", "Delhi NCR", "Hyderabad", "Chennai", "Ahmedabad", "Kolkata", "Goa", "Jaipur"];
  return (
    <div className="overflow-hidden bg-gold py-4 font-bold text-ink">
      <div className="flex w-max animate-marquee gap-12">
        {[...cities, ...cities].map((c, i) => <span key={i}>🏙️ {c}</span>)}
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="bg-ink py-24 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal><h2 className="text-center text-3xl font-extrabold sm:text-4xl">Loved by owners & renters</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map(([n, t], i) => (
            <Reveal key={n} delay={i * 120}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7">
                <p className="text-gold">★★★★★</p>
                <p className="mt-3 text-white/80">“{t}”</p>
                <p className="mt-5 font-bold">{n}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-24">
      <Reveal>
        <div className="rounded-[2rem] bg-gradient-to-r from-brand to-emerald-500 p-10 text-center text-white sm:p-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Own a property? List it free today.</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/85">Reach thousands of verified buyers and tenants in minutes.</p>
          <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <input type="email" placeholder="Your email" className="flex-1 rounded-full px-5 py-3 text-ink outline-none" />
            <button type="button" className="rounded-full bg-ink px-7 py-3 font-bold hover:bg-gold hover:text-ink">Get started</button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} Rera<span className="font-bold text-gold">House</span>. All rights reserved. RERA-compliant listings.
    </footer>
  );
}
