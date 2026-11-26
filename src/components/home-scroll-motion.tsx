"use client";

import { useEffect, useRef } from "react";

export function HomeScrollMotion() {
  const progressBar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (CSS.supports("animation-timeline: view()") && CSS.supports("animation-range: 0px 255px")) return;

    const bar = progressBar.current;
    const home = bar?.parentElement;
    const frame = home?.querySelector<HTMLElement>(".hero-frame");
    const art = frame?.querySelector<HTMLElement>(".hero-art");
    if (!home || !bar || !frame || !art) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;

    function enable() {
      if (!home || !bar || !frame || !art) return;
      let pendingFrame = 0;
      let lastOpening = -1;
      let lastDepth = -1;
      let openingDistance = 255;
      const reveals: Animation[] = [];
      const observer = new IntersectionObserver((entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          const heading = target.classList.contains("heading-reveal");
          const elements = heading ? Array.from(target.children) : [target];
          elements.forEach((element, index) => {
            const offset = heading ? "translateY(105%)" : "translateY(32px) scale(.97)";
            const order = Number((element as HTMLElement).style.getPropertyValue("--card-order")) || 0;
            reveals.push(element.animate([
              { opacity: heading ? .22 : .48, transform: offset },
              { opacity: 1, transform: "translateY(0)" },
            ], { duration: 620, delay: Math.max(index, order) * 85, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
          });
        }
      }, { threshold: .09 });

      home.querySelectorAll(".scroll-reveal, .heading-reveal").forEach((element) => observer.observe(element));
      bar.classList.add("page-scroll-progress-fallback");

      function update() {
        pendingFrame = 0;
        if (!bar || !frame || !art) return;
        const root = document.documentElement;
        const y = Math.max(0, root.scrollTop);
        const length = root.scrollHeight - root.clientHeight;
        const opening = Math.min(1, y / openingDistance);
        const depth = Math.min(1, y / 760);
        bar.style.transform = `scaleX(${length > 0 ? y / length : 0})`;
        if (opening !== lastOpening) {
          frame.style.clipPath = `inset(0 calc(var(--hero-gutter) * ${1 - opening}) 0 round calc(var(--hero-round) * ${1 - opening}))`;
          lastOpening = opening;
        }
        if (depth !== lastDepth) {
          art.style.transform = `translateY(${depth * 4.5}%) scale(${1.03 + .07 * depth})`;
          lastDepth = depth;
        }
      }

      function scheduleUpdate() {
        if (!pendingFrame) pendingFrame = window.requestAnimationFrame(update);
      }

      function updateSize() {
        if (!frame) return;
        openingDistance = Number.parseFloat(getComputedStyle(frame).getPropertyValue("--hero-open-distance")) || 255;
        scheduleUpdate();
      }

      updateSize();
      const resize = new ResizeObserver(updateSize);
      resize.observe(home);
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", updateSize);

      return () => {
        window.cancelAnimationFrame(pendingFrame);
        window.removeEventListener("scroll", scheduleUpdate);
        window.removeEventListener("resize", updateSize);
        resize.disconnect();
        observer.disconnect();
        reveals.forEach((animation) => animation.cancel());
        bar.classList.remove("page-scroll-progress-fallback");
        bar.style.removeProperty("transform");
        frame.style.removeProperty("clip-path");
        art.style.removeProperty("transform");
      };
    }

    function syncMotion() {
      stop?.();
      stop = motion.matches ? enable() : undefined;
    }

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      stop?.();
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  return <div className="page-scroll-progress" ref={progressBar} aria-hidden="true" />;
}
