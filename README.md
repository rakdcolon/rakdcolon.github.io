# Rohan Karamel

[Portfolio](https://rakdcolon.github.io/) · [GitHub profile](https://github.com/rakdcolon)

A statically exported Next.js portfolio with a small Mandelbrot explorer. The first frame, project links, work history and contact details are available before JavaScript loads. Select a point in the image to zoom or use the keyboard-accessible controls below it.

## Development

Run `npm ci` and `npm run dev`. Open [localhost:3000](http://localhost:3000).

- Run `npm run lint` and `npm run build` before release. The generated site is in `out/`.
- Update the introduction, experience and projects in `src/components/sections/`. Contact links live in `src/lib/links.ts`. The page title and social preview are in `src/app/layout.tsx`.
- The GitHub Pages workflow deploys pushes to `main`. The [profile README](https://github.com/rakdcolon/rakdcolon) lives in its own repository.

## Artwork

The TypeScript explorer uses escape times to color points on the complex plane. It draws its own frames in the browser. [MandelbrotGPU](https://github.com/rakdcolon/MandelbrotGPU) is the separate Swift and Metal project.

The [Puddle](https://solvepuddle.com/) cover uses the daily puzzle’s connected blue maze and the Puddle wordmark. The particle wave is a mathematical illustration for [mtlphys](https://github.com/rakdcolon/mtlphys). The MandelbrotGPU cover shows a spiral at 2,200× magnification, rendered separately from the interactive explorer. The [JLLM](https://github.com/rakdcolon/JLLM) cover illustrates its four attention heads. Each row uses synthetic attention weights that sum to one. The blank cells represent future token positions.

The generated images are checked in. To refresh the artwork after changing the palette or initial view, run `npm run art` with Node 22.18 or newer. The optional `npm run art -- --banner` also writes the profile panorama to `mandelbrot.png` in this directory.

DM Sans and Newsreader are served locally with their licenses in `public/licenses/`.
