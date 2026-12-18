"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Starting values for the architectural pixel reveal. */
const PIXEL_REVEAL_CONFIG = {
  cellSize: 10,
  revealRadius: 115,
  denseCentreRatio: 0.45,
  scatteredOuterRatio: 1.25,
  fadeInDuration: 100,
  fadeOutDuration: 350,
  pointerSmoothing: 40,
  maxDevicePixelRatio: 2,
} as const;

type PixelRevealImageProps = {
  src: string;
  outlineSrc?: string;
  alt: string;
  sizes: string;
  className?: string;
  cellSize?: number;
  revealRadius?: number;
  fadeInDuration?: number;
  fadeOutDuration?: number;
};

type Cell = { x: number; y: number; random: number; alpha: number };

function stableRandom(column: number, row: number) {
  let value = Math.imul(column + 1, 374761393) + Math.imul(row + 1, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** The photo and outline use the same centre-cropped source geometry. */
function drawCover(context: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  context.drawImage(
    image,
    (image.naturalWidth - sourceWidth) / 2,
    (image.naturalHeight - sourceHeight) / 2,
    sourceWidth,
    sourceHeight,
    0,
    0,
    width,
    height,
  );
}

export function PixelRevealImage({
  src,
  outlineSrc,
  alt,
  sizes,
  className = "",
  cellSize = PIXEL_REVEAL_CONFIG.cellSize,
  revealRadius = PIXEL_REVEAL_CONFIG.revealRadius,
  fadeInDuration = PIXEL_REVEAL_CONFIG.fadeInDuration,
  fadeOutDuration = PIXEL_REVEAL_CONFIG.fadeOutDuration,
}: PixelRevealImageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const interactionRef = useRef<{
    enter: (x: number, y: number) => void;
    move: (x: number, y: number) => void;
    leave: () => void;
  } | null>(null);
  const [fullPhoto, setFullPhoto] = useState(false);
  const [fallback, setFallback] = useState(!outlineSrc);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || !outlineSrc) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      queueMicrotask(() => setFallback(true));
      return;
    }

    const mask = makeCanvas(1, 1);
    const composite = makeCanvas(1, 1);
    const colour = makeCanvas(1, 1);
    const maskContext = mask.getContext("2d");
    const compositeContext = composite.getContext("2d");
    const colourContext = colour.getContext("2d");
    if (!maskContext || !compositeContext || !colourContext) {
      queueMicrotask(() => setFallback(true));
      return;
    }

    let disposed = false;
    let ready = false;
    let visible = false;
    let pointerInside = false;
    let frame = 0;
    let lastFrame = 0;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let cells: Cell[] = [];
    let pointer = { x: 0, y: 0 };
    let targetPointer = { x: 0, y: 0 };
    const image = new window.Image();

    const clear = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
    };
    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;
      ratio = Math.min(window.devicePixelRatio || 1, PIXEL_REVEAL_CONFIG.maxDevicePixelRatio);
      const pixelWidth = Math.max(1, Math.round(width * ratio));
      const pixelHeight = Math.max(1, Math.round(height * ratio));
      for (const surface of [canvas, mask, composite, colour]) {
        surface.width = pixelWidth;
        surface.height = pixelHeight;
      }
      cells = [];
      for (let row = 0; row < Math.ceil(height / cellSize); row++) {
        for (let column = 0; column < Math.ceil(width / cellSize); column++) {
          cells.push({ x: column * cellSize, y: row * cellSize, random: stableRandom(column, row), alpha: 0 });
        }
      }
      if (ready) {
        colourContext.clearRect(0, 0, pixelWidth, pixelHeight);
        drawCover(colourContext, image, pixelWidth, pixelHeight);
      }
      clear();
      lastFrame = 0;
    };

    const draw = (now: number) => {
      frame = 0;
      if (!ready || !visible || document.hidden || reducedMotion || !width || !height) {
        lastFrame = 0;
        return;
      }
      const elapsed = lastFrame ? Math.min(now - lastFrame, 64) : 16;
      lastFrame = now;
      if (pointerInside) {
        const smoothing = 1 - Math.exp(-elapsed / PIXEL_REVEAL_CONFIG.pointerSmoothing);
        pointer.x += (targetPointer.x - pointer.x) * smoothing;
        pointer.y += (targetPointer.y - pointer.y) * smoothing;
      }

      maskContext.clearRect(0, 0, mask.width, mask.height);
      const centre = revealRadius * PIXEL_REVEAL_CONFIG.denseCentreRatio;
      const outer = revealRadius * PIXEL_REVEAL_CONFIG.scatteredOuterRatio;
      let hasVisibleCells = false;
      for (const cell of cells) {
        let target = 0;
        if (pointerInside) {
          const distance = Math.hypot(cell.x + cellSize / 2 - pointer.x, cell.y + cellSize / 2 - pointer.y);
          if (distance <= centre) {
            target = cell.random < 0.97 ? 1 : 0;
          } else if (distance < revealRadius) {
            const falloff = (distance - centre) / (revealRadius - centre);
            target = cell.random < 0.84 * Math.pow(1 - falloff, 0.8) ? 1 : 0;
          } else if (distance < outer) {
            const falloff = (distance - revealRadius) / (outer - revealRadius);
            target = cell.random < 0.09 * (1 - falloff) ? 1 : 0;
          }
        }
        const duration = target > cell.alpha ? fadeInDuration : fadeOutDuration;
        cell.alpha += (target - cell.alpha) * (1 - Math.exp(-elapsed / Math.max(1, duration / 3)));
        if (cell.alpha < 0.01) cell.alpha = 0;
        if (cell.alpha > 0.99) cell.alpha = 1;
        if (cell.alpha === 0) continue;
        hasVisibleCells = true;
        maskContext.fillStyle = `rgba(255,255,255,${cell.alpha})`;
        maskContext.fillRect(
          Math.round(cell.x * ratio),
          Math.round(cell.y * ratio),
          Math.ceil(Math.min(cellSize, width - cell.x) * ratio),
          Math.ceil(Math.min(cellSize, height - cell.y) * ratio),
        );
      }

      clear();
      if (hasVisibleCells) {
        compositeContext.globalCompositeOperation = "source-over";
        compositeContext.globalAlpha = 1;
        compositeContext.clearRect(0, 0, composite.width, composite.height);
        compositeContext.drawImage(colour, 0, 0);
        compositeContext.globalCompositeOperation = "destination-in";
        compositeContext.drawImage(mask, 0, 0);
        compositeContext.globalCompositeOperation = "source-over";
        context.drawImage(composite, 0, 0);
      }
      if (pointerInside || hasVisibleCells) frame = requestAnimationFrame(draw);
      else lastFrame = 0;
    };
    const start = () => {
      if (!frame && visible && ready && !document.hidden && !reducedMotion) {
        lastFrame = 0;
        frame = requestAnimationFrame(draw);
      }
    };
    interactionRef.current = {
      enter(x, y) {
        pointerInside = true;
        pointer = { x, y };
        targetPointer = { x, y };
        start();
      },
      move(x, y) {
        targetPointer = { x, y };
        start();
      },
      leave() {
        pointerInside = false;
        start();
      },
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else {
        pointerInside = false;
        stop();
        cells.forEach((cell) => { cell.alpha = 0; });
        clear();
      }
    }, { threshold: 0.01 });
    visibilityObserver.observe(host);
    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    image.src = src;
    image.decode().then(() => {
      if (disposed) return;
      ready = true;
      resize();
      start();
    }).catch(() => {
      if (!disposed) setFallback(true);
    });

    return () => {
      disposed = true;
      interactionRef.current = null;
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [src, outlineSrc, cellSize, revealRadius, fadeInDuration, fadeOutDuration, reducedMotion]);

  const handlePointer = (event: React.PointerEvent<HTMLDivElement>, entering = false) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    if (reducedMotion) setHovered(true);
    else if (entering) interactionRef.current?.enter(x, y);
    else interactionRef.current?.move(x, y);
  };

  const showPhoto = fallback || fullPhoto || (reducedMotion && hovered);

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden bg-black ${className}`}
      onPointerEnter={(event) => handlePointer(event, true)}
      onPointerMove={(event) => handlePointer(event)}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
        interactionRef.current?.leave();
        setHovered(false);
      }}
    >
      {outlineSrc && !fallback && (
        <Image src={outlineSrc} alt={alt} fill sizes={sizes} className="object-cover object-center" onError={() => setFallback(true)} />
      )}
      <Image src={src} alt={outlineSrc && !fallback ? "" : alt} fill sizes={sizes} className={`object-cover object-center ${showPhoto ? "opacity-100" : "opacity-0"}`} />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
      {!fallback && (
        <button
          type="button"
          aria-pressed={fullPhoto}
          aria-label={`${fullPhoto ? "Show outline of" : "View full photograph of"} ${alt}`}
          onClick={() => setFullPhoto((current) => !current)}
          className="absolute right-[12px] bottom-[12px] z-[2] cursor-pointer border border-white/35 bg-black/80 px-[10px] py-[6px] font-mono text-[11px] leading-[16px] uppercase tracking-[0.08em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9152]"
        >
          {fullPhoto ? "Show outline" : "View photo"}
        </button>
      )}
    </div>
  );
}
