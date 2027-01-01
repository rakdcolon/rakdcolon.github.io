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

// A causal mask only allows each token to attend to itself and earlier tokens.
// These illustrative heads favor nearby, periodic, anchor and offset positions.
function attentionRow(head, row) {
  const scores = Array.from({ length: row + 1 }, (_, col) => {
    const distance = row - col;
    const pattern = [
      Math.exp(-distance * .55),
      (.5 + .5 * Math.cos(distance * Math.PI / 2)) ** 2,
      Math.exp(-(col % 5) * 1.3),
      Math.exp(-Math.abs(distance - 4) * .65),
    ][head];
    return Math.exp(2.85 * pattern + .64 * Math.sin(row * 1.3 + col * 2.1)
      + .46 * Math.cos((row + 2) * (col + 1) * .84));
  });
  const sum = scores.reduce((a, b) => a + b, 0);
  return scores.map(score => score / sum);
}

function attentionColor(weight) {
  if (weight === undefined) return "#eff8ff";
  // Bring out small weights while keeping a consistent scale across heads.
  const t = Math.min(1, Math.sqrt(3.5 * weight));
  const rgb = [197 - 181 * t, 232 - 195 * t, 255 - 75 * t ** 2].map(Math.round);
  return `rgb(${rgb.join(",")})`;
}

function attention() {
  const panels = [], shadows = [];
  for (let head = 0; head < 4; head++) {
    const cells = [];
    for (let row = 0; row < 16; row++) {
      const weights = attentionRow(head, row);
      for (let col = 0; col < 16; col++) {
        const color = attentionColor(weights[col]);
        cells.push(`<rect x="${17 + col * 18}" y="${17 + row * 18}" width="16" height="16" rx="2" fill="${color}"/>`);
      }
    }
    const x = 78 + head * 259, y = 135 + head * 15;
    const plane = `matrix(.82 -.30 0 1 ${x} ${y})`;
    shadows.push(`<ellipse transform="${plane}" cx="176" cy="344" rx="222" ry="33" fill="url(#shadow)"/>`);
    panels.push(`<g transform="${plane}">
      <rect x="6" y="2" width="320" height="320" rx="15" fill="url(#rim)"/>
      <rect width="320" height="320" rx="15" fill="#d8eaff" stroke="white" stroke-width="3"/>
      ${cells.join("")}
      <rect width="320" height="320" rx="15" fill="url(#shine)"/>
    </g>`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="540">
    <defs>
      <linearGradient id="bg" x2="100%" y2="100%">
        <stop stop-color="#e3f4ff"/><stop offset="1" stop-color="#83b5fa"/>
      </linearGradient>
      <radialGradient id="shadow">
        <stop stop-color="#214eab" stop-opacity=".22"/>
        <stop offset="1" stop-color="#245ed4" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="shine" x2="100%" y2="25%">
        <stop stop-color="white" stop-opacity=".17"/><stop offset=".55" stop-color="white" stop-opacity="0"/>
        <stop offset="1" stop-color="#042b93" stop-opacity=".05"/>
      </linearGradient>
      <linearGradient id="rim" x2="0" y2="100%">
        <stop stop-color="#f2ffff"/><stop offset=".08" stop-color="#8fb4ed"/>
        <stop offset=".95" stop-color="#658dda"/><stop offset="1" stop-color="#375dbb"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="540" fill="url(#bg)"/>
    ${shadows.join("")}${panels.reverse().join("")}
  </svg>`;
  return sharp(Buffer.from(svg), { density: 144 }).resize(1200, 540);
}

await fractal(2400, 1080, { x: -0.76105, y: 0.0848, zoom: 2200 }).webp({ quality: 94 }).toFile("public/mandelbrot-spiral.webp");
await attention().webp({ quality: 95 }).toFile("public/attention-heads.webp");
await fractal(2280, 1520).webp({ quality: 93 }).toFile("public/seahorse.webp");
await fractal(2400, 1260).jpeg({ quality: 91 }).toFile("public/mandelbrot.jpg");
await wave().webp({ quality: 94 }).toFile("public/particles.webp");
if (process.argv.includes("--banner")) {
  await fractal(3600, 640).png({ palette: true, quality: 94 }).toFile("mandelbrot.png");
}
