"use client";

import { useEffect, useRef } from "react";
import { drawHeroFlow } from "./hero-flow";

export function HeroMotion() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    const art = surface?.parentElement;
    const context = surface?.getContext("2d", { alpha: true });
    if (!surface || !art || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastDraw = 0;
    let time = 0;
    let visible = true;
    let needsDraw = true;
    let hasDrawn = false;

    function draw(now: number) {
      frame = 0;
      if (!width || !height || !visible || document.hidden || !context || !art) return;
      const playing = !motion.matches;
      const elapsed = lastDraw ? now - lastDraw : 0;
      if (needsDraw || (playing && elapsed >= 30)) {
        if (playing) time += Math.min(elapsed, 64) / 1000;
        drawHeroFlow(context, width, height, time);
        if (!hasDrawn) {
          art.setAttribute("data-flow-ready", "");
          hasDrawn = true;
        }
        lastDraw = now;
        needsDraw = false;
      }
      if (playing) schedule();
    }

    function schedule() {
      if (!frame && visible && !document.hidden) frame = window.requestAnimationFrame(draw);
    }

    function resize() {
      if (!surface || !context) return;
      width = surface.clientWidth;
      height = surface.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(1, 1280 / width, 800 / height);
      surface.width = Math.ceil(width * ratio);
      surface.height = Math.ceil(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      needsDraw = true;
      schedule();
    }

    function resetClock() {
      lastDraw = 0;
      needsDraw = true;
      schedule();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(surface);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      art.toggleAttribute("data-flow-offscreen", !visible);
      resetClock();
    });
    visibility.observe(art);
    motion.addEventListener("change", resetClock);
    document.addEventListener("visibilitychange", resetClock);
    resize();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      motion.removeEventListener("change", resetClock);
      document.removeEventListener("visibilitychange", resetClock);
      art.removeAttribute("data-flow-ready");
      art.removeAttribute("data-flow-offscreen");
    };
  }, []);

  return (
    <div className="hero-frame" aria-hidden="true">
      <div className="hero-art">
        <canvas ref={canvas} />
      </div>
    </div>
  );
}
