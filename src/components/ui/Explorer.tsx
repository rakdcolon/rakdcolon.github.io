"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { initialView, paintRow, type View } from "@/lib/mandelbrot";

const maxZoom = 2 ** 24;

export function Explorer() {
  const [view, setView] = useState<View>(initialView);
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const canvas = ref.current;
    if (!canvas || view === initialView) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    const pixels = ctx.createImageData(width, height);
    let row = 0, frame = 0;

    // Yield on slower devices and drop unfinished frames after another click.
    function draw() {
      const deadline = performance.now() + 8;
      do {
        paintRow(view, width, height, row++, pixels.data);
      } while (row < height && performance.now() < deadline);
      if (row === height) ctx?.putImageData(pixels, 0, 0);
      else frame = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(frame);
  }, [view]);

  function zoomIn(event: MouseEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const step = 3 / (view.zoom * bounds.height);
    // Enter and Space zoom at the center of the image.
    const dx = event.detail ? event.clientX - bounds.left - bounds.width / 2 : 0;
    const dy = event.detail ? event.clientY - bounds.top - bounds.height / 2 : 0;
    setView({ x: view.x + dx * step, y: view.y - dy * step, zoom: view.zoom * 2 });
  }

  return (
    <figure className="explorer">
      <button type="button" className="fractal" aria-label="Zoom in on the Mandelbrot set"
        title="Select a point to zoom in" onClick={zoomIn} disabled={!ready || view.zoom >= maxZoom}>
        <Image src="/seahorse.webp" width={1140} height={760} priority
          alt="A blue spiral on the boundary of the Mandelbrot set" />
        <canvas width={780} height={520} ref={ref} hidden={view === initialView} aria-hidden />
      </button>
      <figcaption>
        <span>Mandelbrot set</span>
        <span className="zoom" aria-live="polite">{view.zoom.toLocaleString("en-US")}×</span>
        {ready && <div className="controls">
          <button type="button" aria-label="Zoom out" title="Zoom out" disabled={view.zoom <= 1}
            onClick={() => setView({ ...view, zoom: view.zoom / 2 })}><Minus size={16} aria-hidden /></button>
          <button type="button" aria-label="Zoom in" title="Zoom in" disabled={view.zoom >= maxZoom}
            onClick={() => setView({ ...view, zoom: view.zoom * 2 })}><Plus size={16} aria-hidden /></button>
          <button type="button" aria-label="Reset view" title="Reset view"
            onClick={() => setView(initialView)}><RotateCcw size={15} aria-hidden /></button>
        </div>}
      </figcaption>
    </figure>
  );
}
