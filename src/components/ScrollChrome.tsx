"use client";

import { useEffect, useState } from "react";

type ScrollChromeProps = {
  slideCount: number;
};

export function ScrollChrome({ slideCount }: ScrollChromeProps) {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scrollEl = document.querySelector<HTMLElement>(".page-scroll");
    if (!scrollEl) return;

    const sections = scrollEl.querySelectorAll<HTMLElement>(".photo-section");

    const isWindowScroll = () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 767px)").matches;

    const update = () => {
      if (isWindowScroll()) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? window.scrollY / max : 0);
      } else {
        const max = scrollEl.scrollHeight - scrollEl.clientHeight;
        setProgress(max > 0 ? scrollEl.scrollTop / max : 0);
      }

      const mid = window.innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;

      sections.forEach((sec, i) => {
        const r = sec.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });

      setActiveIndex(best);
    };

    const onScroll = () => update();

    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [slideCount]);

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <nav className="slide-dots" aria-label="Прогресс по слайдам">
        {Array.from({ length: slideCount }, (_, i) => (
          <span
            key={i}
            className={`slide-dot${i === activeIndex ? " is-active" : ""}`}
          />
        ))}
      </nav>
    </>
  );
}
