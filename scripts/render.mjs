import sharp from "sharp";
import { initialView, paintRow } from "../src/lib/mandelbrot.ts";

function fractal(width, height) {
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let row = 0; row < height; row++) {
    paintRow(initialView, width, height, row, pixels);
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

await fractal(2280, 1520).webp({ quality: 93 }).toFile("public/seahorse.webp");
await fractal(2400, 1260).jpeg({ quality: 91 }).toFile("public/mandelbrot.jpg");
await wave().webp({ quality: 94 }).toFile("public/particles.webp");
if (process.argv.includes("--banner")) {
  await fractal(3600, 640).png({ palette: true, quality: 94 }).toFile("mandelbrot.png");
}
