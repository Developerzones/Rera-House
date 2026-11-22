import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Stats, Properties, Services, HowItWorks, Marquee, Reviews, CTA, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Properties />
      <Marquee />
      <Services />
      <HowItWorks />
      <Reviews />
      <CTA />
      <Footer />
    </main>
  );
}
