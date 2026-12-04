import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Promises } from "@/components/home/Promises";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <main className="flex flex-1 flex-col">
        <Hero />
        <HowItWorks />
        <Promises />
      </main>
      <SiteFooter />
    </>
  );
}
