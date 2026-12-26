"use client";

import { useEffect } from "react";

/**
 * All scroll motion for the site, in one place:
 * - elements with `data-reveal` fade up when they enter the viewport;
 * - numbers with `data-count` count up from zero the first time they are seen;
 * - `.timeline` draws its line as the reader scrolls through it.
 *
 * The HTML already holds the final state (visible text, real numbers), so the
 * page reads correctly without scripts and with reduced motion.
 */
export function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));

    if (reduced || !("IntersectionObserver" in window)) {
      reveal.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const format = new Intl.NumberFormat("en-US");
    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix ?? "";
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = format.format(Math.round(target * eased)) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    counters.forEach((el) => (el.textContent = "0" + (el.dataset.suffix ?? "")));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (el.dataset.count) countUp(el);
          else el.classList.add("is-in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    reveal.forEach((el) => io.observe(el));
    counters.forEach((el) => io.observe(el));

    const lines = Array.from(document.querySelectorAll<HTMLElement>(".timeline"));
    const onScroll = () => {
      const vh = window.innerHeight;
      for (const line of lines) {
        const r = line.getBoundingClientRect();
        const progress = (vh * 0.7 - r.top) / r.height;
        line.style.setProperty("--progress", String(Math.max(0, Math.min(1, progress))));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
