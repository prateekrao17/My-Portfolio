import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import WorkShowcase from "@/components/WorkShowcase";
import Methods from "@/components/Methods";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import AnimatedSection from "@/components/AnimatedSection";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <AnimatedSection>
        <Stats />
      </AnimatedSection>
      <AnimatedSection>
        <WorkShowcase />
      </AnimatedSection>
      <AnimatedSection>
        <Methods />
      </AnimatedSection>
      <AnimatedSection>
        <Experience />
      </AnimatedSection>
      <AnimatedSection>
        <Education />
      </AnimatedSection>
      <Contact />
    </main>
  );
}
