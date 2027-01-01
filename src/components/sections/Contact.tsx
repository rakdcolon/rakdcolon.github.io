import { ArrowUp, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { email, github, linkedin } from "@/lib/links";

export function Contact() {
  return (
    <footer id="contact">
      <div className="section-heading">
        <h2>Get in touch</h2>
        <a className="back" href="#top">Back to top <ArrowUp size={16} aria-hidden /></a>
      </div>
      <div className="contact-links">
        <a href={"mailto:" + email}>{email}<ArrowUpRight size={18} aria-hidden /></a>
        <a href={github}><Github size={17} aria-hidden />GitHub</a>
        <a href={linkedin}><Linkedin size={17} aria-hidden />LinkedIn</a>
      </div>
    </footer>
  );
}
