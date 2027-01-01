import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { github, puddle } from "@/lib/links";

const projects = [
  {
    name: "Puddle",
    stack: "TypeScript · Next.js",
    source: github + "/puddle",
    demo: puddle,
    image: "/puddle.svg",
    description: "A daily puzzle game with custom interactive boards. Trace a route between islands or build a word ladder, then compare your approach with a step-by-step solution.",
  },
  {
    name: "mtlphys",
    stack: "C++ · Metal",
    source: github + "/mtlphys",
    image: "/particles.webp",
    description: "A 3D fluid simulator for Apple silicon. I wrote Metal shaders to find nearby particles, simulate how they interact and render them as a continuous liquid surface.",
  },
  {
    name: "MandelbrotGPU",
    stack: "Swift · Metal",
    source: github + "/MandelbrotGPU",
    image: "/mandelbrot-spiral.webp",
    description: "A macOS fractal explorer powered by a custom Metal compute shader. Pan and zoom through the Mandelbrot set, then export your favorite view as a 16K PNG.",
  },
  {
    name: "JLLM",
    stack: "Java",
    source: github + "/JLLM",
    image: "/attention-heads.webp",
    description: "A transformer language model that predicts the next token in a sequence. I wrote the tokenizer, multi-head attention and backpropagation code from scratch in Java.",
  },
];

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected projects</h2>
        <a href={github + "?tab=repositories"}>All repositories <ArrowUpRight size={16} aria-hidden /></a>
      </div>
      <div className="features">
        {projects.map(({ name, stack, source, demo, image, description }) => (
          <article key={name}>
            <a className="art" href={demo ?? source}
              aria-label={demo ? `Play ${name}` : `View ${name} on GitHub`}>
              <Image src={image} alt="" fill />
            </a>
            <div className="project-title">
              <h3><a href={demo ?? source}>{name} <ArrowUpRight size={19} aria-hidden /></a></h3>
              <span>{stack}</span>
            </div>
            <p>{description}</p>
            <a className="source" href={source} aria-label={`Source for ${name} on GitHub`}>
              <Code2 size={17} aria-hidden />Source
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
