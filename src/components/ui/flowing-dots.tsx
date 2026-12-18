"use client";

import { useEffect, useRef } from "react";

type FlowingDotsProps = {
  className?: string;
  /** Distance between dot centres, in CSS pixels. */
  gap?: number;
};

/**
 * A dot grid that breathes: slow, overlapping waves drift across it like
 * water, so each dot swells and brightens as a crest passes, with the odd
 * orange glint where crests meet. Draws only while on screen, and holds a
 * still frame for reduced motion.
 */
export function FlowingDots({ className = "", gap = 24 }: FlowingDotsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (seconds: number) => {
      context.clearRect(0, 0, width, height);
      const centreX = width / 2;
      const centreY = height / 2;
      // Offset so the grid stays centred on the section, like the portrait.
      const offsetX = (centreX % gap) - gap;
      const offsetY = (centreY % gap) - gap;
      const t = seconds * 0.55;

      for (let y = offsetY; y < height + gap; y += gap) {
        for (let x = offsetX; x < width + gap; x += gap) {
          // Three slow waves at different angles: a long swell, a cross
          // current and a gentle ripple out from the centre.
          const dx = x - centreX;
          const dy = y - centreY;
          const swell = Math.sin(x * 0.012 + y * 0.006 - t);
          const current = Math.sin(y * 0.017 - x * 0.004 + t * 0.7);
          const ripple = Math.sin(Math.hypot(dx, dy) * 0.02 - t * 1.3);
          const wave = (swell + current * 0.6 + ripple * 0.5) / 2.1; // -1…1
          const crest = Math.max(0, wave);

          // Fade toward the edges so the text on either side stays calm.
          const edge = Math.min(1, Math.hypot(dx / (width * 0.62), dy / (height * 0.7)));
          const fade = 1 - edge * edge;
          if (fade <= 0) continue;

          const radius = 0.8 + crest * 1.1;
          const glint = crest > 0.82;
          context.fillStyle = glint
            ? `rgba(255, 145, 82, ${(0.25 + (crest - 0.82) * 2.5) * fade})`
            : `rgba(255, 255, 255, ${(0.2 + crest * 0.28) * fade})`;
          context.beginPath();
          context.arc(x, y, radius, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const tick = (now: number) => {
      draw(now / 1000);
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw(0);
        return;
      }
      if (visible && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };

    resize();
    draw(0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion.matches || !visible) draw(0);
    });
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    visibilityObserver.observe(canvas);

    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [gap]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none block ${className}`.trim()} />;
}
