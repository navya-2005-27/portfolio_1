import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PremiumCursor from "@/components/PremiumCursor";

export default function Index() {
  return (
    <div className="bg-background text-foreground">
      <PremiumCursor />
      <Navigation />
      <main className="pt-16">
        <Hero />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
