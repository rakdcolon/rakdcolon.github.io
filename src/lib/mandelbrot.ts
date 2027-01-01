// The vertical span is three units at 1x. The same projection is used for
// the static first frame, the interactive canvas and the profile panorama.
export type View = { x: number; y: number; zoom: number };
export const initialView: View = { x: -0.74342, y: 0.1315, zoom: 512 };

const ink = [9, 16, 51];
const palette = [
  [247, 246, 238], [214, 231, 251], [133, 184, 247], [51, 108, 224],
  [29, 61, 176], [15, 29, 97], ink, [41, 109, 228], [171, 225, 250],
  [255, 252, 237], [98, 167, 245], [21, 47, 153], ink, [47, 85, 209],
  [146, 186, 253], [241, 245, 243],
];

export function paintRow(view: View, width: number, height: number, row: number,
  pixels: Uint8ClampedArray) {
  const step = 3 / (height * view.zoom);
  const cy = view.y - (row + 0.5 - height / 2) * step;
  const limit = Math.round(125 + 9 * Math.log2(view.zoom));
  for (let col = 0; col < width; col++) {
    const cx = view.x + (col + 0.5 - width / 2) * step;
    let x = 0, y = 0, xx = 0, yy = 0, n = 0;
    while (xx + yy < 256 && n < limit) {
      y = 2 * x * y + cy;
      x = xx - yy + cx;
      xx = x * x;
      yy = y * y;
      n++;
    }
    const p = 4 * (row * width + col);
    if (n === limit) {
      pixels[p] = ink[0];
      pixels[p + 1] = ink[1];
      pixels[p + 2] = ink[2];
    } else {
      const smooth = n + 1 - Math.log2(Math.log2(xx + yy) / 2);
      const shade = (Math.log2(smooth + 1) * 10 + 8) % palette.length;
      const index = Math.floor(shade);
      const a = palette[index], b = palette[(index + 1) % palette.length];
      for (let k = 0; k < 3; k++) {
        pixels[p + k] = a[k] + (b[k] - a[k]) * (shade - index);
      }
    }
    pixels[p + 3] = 255;
  }
}
