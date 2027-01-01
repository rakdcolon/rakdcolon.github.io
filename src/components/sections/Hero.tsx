import { Github, Linkedin, Mail } from "lucide-react";
import { email, github, linkedin } from "@/lib/links";
import { Explorer } from "../ui/Explorer";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="intro">
        <h1 id="name">Rohan Karamel</h1>
        <p className="role">Software engineer at <strong>Capital One</strong></p>
        <p className="lede">
          I build distributed data pipelines that help teams protect sensitive
          information. Outside of work, I make daily puzzles, write GPU code and play piano.
        </p>
        <div className="social">
          <a className="primary" href={"mailto:" + email}><Mail size={17} aria-hidden />Get in touch</a>
          <a href={github} aria-label="GitHub profile"><Github size={22} aria-hidden /></a>
          <a href={linkedin} aria-label="LinkedIn profile"><Linkedin size={22} aria-hidden /></a>
        </div>
      </div>
      <Explorer />
    </section>
  );
}
