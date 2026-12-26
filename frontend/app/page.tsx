// app/page.tsx
import Hero from "@/components/home/Hero";
import CardSection from "@/components/home/CardSection";
import WhyManzilen from "@/components/home/WhyManzilen";
import TrustSection from "@/components/home/TrustSection";
import { homestays } from "@/data/data";
import AboutUs from "@/components/home/AboutUs";
import ScrollReveal from "@/components/home/ScrollReveal";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Only products flagged isQuickGetaway = true */}
      <ScrollReveal>
        <CardSection
          id="quick-plans"
          title="Quick getaways"
          subtitle="Short group departures that fit into a long weekend."
          variant="dark"
          source="quick-getaways"
        />
      </ScrollReveal>

      <ScrollReveal>
        <CardSection
          id="stays"
          title="Stay with locals"
          subtitle="Verified homestays run by hosts who live there."
          variant="light"
          items={homestays}
          unit="Nights"
        />
      </ScrollReveal>

      <ScrollReveal>
        <WhyManzilen />
      </ScrollReveal>
      <ScrollReveal>
        <AboutUs />
      </ScrollReveal>
      <ScrollReveal>
        <TrustSection />
      </ScrollReveal>
    </>
  );
}