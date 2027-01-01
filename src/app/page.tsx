import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Navigation } from "@/components/ui/Navigation";

export default function Home() {
  return (
    <div className="wrap">
      <a className="skip" href="#about">Skip to content</a>
      <Navigation />
      <main id="about">
        <Hero />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </div>
  );
}
