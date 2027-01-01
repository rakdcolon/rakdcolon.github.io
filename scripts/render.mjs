import sharp from "sharp";
import { initialView, paintRow } from "../src/lib/mandelbrot.ts";

function fractal(width, height, view = initialView) {
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let row = 0; row < height; row++) {
    paintRow(view, width, height, row, pixels);
  }
  return sharp(Buffer.from(pixels.buffer), {
    raw: { width, height, channels: 4 },
  }).removeAlpha().resize(width / 2, height / 2);
}

// Illustrate the particle grid with a parametric wave, separate from the
// native Metal simulation. Draw distant rows before nearer ones.
function wave() {
  const width = 1200, height = 540;
  const circles = [];
  for (let row = 0; row < 88; row++) {
    const z = row / 87;
    for (let col = -82; col <= 82; col++) {
      const u = col / 52;
      const x = width / 2 + u * (440 + 340 * z) + 95 * Math.sin(z * 4 + u * 1.8);
      const swell = Math.sin(3.65 * u + 4 * z + 0.2) * 107
        + 49 * Math.cos(z * 6.4 - 3 * u + 0.24) + 15 * Math.cos(7 * u + 1 - z * 9);
      const y = 148 + 314 * z + swell + 35 * Math.sin(6 * u + 2 * z);
      const b = Math.max(0, Math.min(1, 0.48 - 0.0034 * swell + Math.cos(3 * u - z * 6.5) * 0.2));
      const radius = 0.95 + 2.9 * z;
      const rgb = [42 + b ** 2 * 157, 98 + 146 * b, 207 + 48 * b].map(Math.round);
      const opacity = 0.23 + 0.32 * z + 0.46 * b;
      circles.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${radius.toFixed(2)}"
        fill="rgb(${rgb.join(",")})" opacity="${opacity.toFixed(2)}"/>`);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs><linearGradient id="bg" x1="0" x2="100%" y1="0" y2="100%">
      <stop stop-color="#101c44"/><stop offset="1" stop-color="#040e20"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#bg)"/>${circles.join("")}</svg>`;
  return sharp(Buffer.from(svg), { density: 144 }).resize(width, height);
}

// Illustrate JLLM's four attention heads with synthetic patterns. The blank
// upper triangles show which future tokens each position cannot attend to.
function attention() {
  const palette = ["#a5d8ff", "#71b4ff", "#336df7", "#102dc6", "#0d1684"];
  const panels = [], shadows = [];
  for (let head = 0; head < 4; head++) {
    const cells = [];
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 16; col++) {
        const distance = row - col;
        const noise = Math.sin((row + 1) * 23.63 + (col + 1) * 71.05 + head * 32.6) * 4782;
        const pattern = [
          Math.exp(-distance * .71),
          Math.sin((row + 2 * col) * .44) ** 6,
          Math.exp(-(col % 5) * 1.7),
          Math.exp(-Math.abs(distance - 4) * .6),
        ][head];
        const weight = .11 + (noise - Math.floor(noise)) ** 3 * .68
          + pattern * .65 + .17 * Math.exp(-distance * .25);
        const color = col > row ? "#edf7ff" : palette[Math.min(4, Math.round(weight * 4))];
        cells.push(`<rect x="${17 + col * 18}" y="${17 + row * 18}" width="16" height="16" rx="2" fill="${color}"/>`);
      }
    }
    const x = 100 + head * 243, y = 135 + head * 15;
    shadows.push(`<ellipse cx="${x + 140}" cy="${y + 282}" rx="197" ry="58" fill="url(#shadow)"/>`);
    panels.push(`<g transform="matrix(.82 -.30 0 1 ${x} ${y})">
      <rect x="7" y="1" width="320" height="320" rx="15" fill="url(#rim)"/>
      <rect width="320" height="320" rx="15" fill="#daeafe" stroke="white" stroke-width="3"/>
      ${cells.join("")}
      <rect width="320" height="320" rx="15" fill="url(#shine)"/>
    </g>`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="540">
    <defs>
      <linearGradient id="bg" x2="100%" y2="100%">
        <stop stop-color="#e3f4ff"/><stop offset="1" stop-color="#76aafc"/>
      </linearGradient>
      <radialGradient id="shadow">
        <stop stop-color="#1044b4" stop-opacity=".46"/><stop offset="1" stop-color="#245ed4" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="shine" x2="100%" y2="25%">
        <stop stop-color="white" stop-opacity=".28"/><stop offset=".42" stop-color="white" stop-opacity="0"/>
        <stop offset=".9" stop-color="#042b93" stop-opacity=".07"/><stop offset="1" stop-color="#042b93" stop-opacity=".36"/>
      </linearGradient>
      <linearGradient id="rim" x2="0" y2="100%">
        <stop stop-color="#f2ffff"/><stop offset=".08" stop-color="#6593e3"/>
        <stop offset=".93" stop-color="#4878db"/><stop offset="1" stop-color="#1244b4"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="540" fill="url(#bg)"/>
    ${shadows.join("")}${panels.reverse().join("")}
  </svg>`;
  return sharp(Buffer.from(svg), { density: 144 }).resize(1200, 540);
}

await fractal(2400, 1080, { x: -1.76, y: 0, zoom: 25 }).webp({ quality: 94 }).toFile("public/minibrot.webp");
await attention().webp({ quality: 95 }).toFile("public/attention.webp");
await fractal(2280, 1520).webp({ quality: 93 }).toFile("public/seahorse.webp");
await fractal(2400, 1260).jpeg({ quality: 91 }).toFile("public/mandelbrot.jpg");
await wave().webp({ quality: 94 }).toFile("public/particles.webp");
if (process.argv.includes("--banner")) {
  await fractal(3600, 640).png({ palette: true, quality: 94 }).toFile("mandelbrot.png");
}
