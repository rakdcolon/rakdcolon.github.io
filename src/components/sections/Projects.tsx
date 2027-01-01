import Image from "next/image";
import { ArrowUpRight, Braces, Code2, Orbit } from "lucide-react";
import { github, puddle } from "@/lib/links";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected projects</h2>
        <a href={github + "?tab=repositories"}>All repositories <ArrowUpRight size={16} aria-hidden /></a>
      </div>
      <div className="features">
        <article>
          <a className="art puddle" href={puddle} aria-label="Play Puddle">
            <Image width={1487} height={634} src="/puddle.svg" alt="" unoptimized />
          </a>
          <div className="project-title">
            <h3><a href={puddle}>Puddle <ArrowUpRight size={19} aria-hidden /></a></h3>
            <span>TypeScript · Next.js</span>
          </div>
          <p>A daily puzzle with a scratchpad and an archive. I wrote the answer checker to accept 1/2, 0.5 and 50% as equivalent while keeping codes like 05 distinct from 5.</p>
          <div className="sources">
            <a href={github + "/puddle"}><Code2 size={17} aria-hidden />Source</a>
            <a href={github + "/puddle/blob/main/app/src/lib/daily/catalog.ts#L60-L86"}>Answer checker <ArrowUpRight size={15} aria-hidden /></a>
          </div>
        </article>
        <article>
          <a className="art particles" href={github + "/mtlphys"} aria-label="View mtlphys on GitHub">
            <Image src="/particles.webp" alt="" width={1200} height={540} />
          </a>
          <div className="project-title">
            <h3><a href={github + "/mtlphys"}>mtlphys <ArrowUpRight size={19} aria-hidden /></a></h3>
            <span>C++ · Metal</span>
          </div>
          <p>A 3D fluid simulator for Apple silicon. I group particles by grid cell so the GPU can read neighboring positions in sequence. The renderer turns the particles into a smooth surface.</p>
          <div className="sources">
            <a href={github + "/mtlphys"}><Code2 size={17} aria-hidden />Source</a>
            <a href={github + "/mtlphys/blob/main/engine/shaders/Spatial.metal#L164-L205"}>Grid shader <ArrowUpRight size={15} aria-hidden /></a>
          </div>
        </article>
      </div>
      <div className="more">
        <a href={github + "/MandelbrotGPU"}>
          <Orbit size={20} aria-hidden />
          <h3>MandelbrotGPU</h3>
          <span>A Swift and Metal fractal explorer that inspired the browser version above.</span>
          <ArrowUpRight size={18} aria-hidden />
        </a>
        <a href={github + "/JLLM"}>
          <Braces size={20} aria-hidden />
          <h3>JLLM</h3>
          <span>A small transformer I built in Java, from tokenizing text to predicting the next token.</span>
          <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
    </section>
  );
}
