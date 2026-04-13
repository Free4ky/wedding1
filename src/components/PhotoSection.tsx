"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type PhotoSectionProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

export function PhotoSection({ src, alt, priority = false }: PhotoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const rootMargin = "-30% 0px -30% 0px";

    const createObserver = () => {
      const useViewport =
        typeof window !== "undefined" &&
        window.matchMedia("(max-width: 767px)").matches;
      const rootEl = useViewport
        ? null
        : document.querySelector<HTMLElement>(".page-scroll");

      return new IntersectionObserver(
        ([entry]) => {
          setIsVisible(entry.isIntersecting);
        },
        {
          root: rootEl,
          rootMargin,
          threshold: 0
        }
      );
    };

    let observer = createObserver();
    observer.observe(node);

    const mq = window.matchMedia("(max-width: 767px)");
    const onBreakpoint = () => {
      observer.disconnect();
      observer = createObserver();
      observer.observe(node);
    };
    mq.addEventListener("change", onBreakpoint);

    return () => {
      mq.removeEventListener("change", onBreakpoint);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`photo-section${isVisible ? " is-visible" : ""}`}
    >
      <div className="photo-frame">
        <Image
          src={src}
          alt={alt}
          fill
          className="photo"
          priority={priority}
          sizes="(max-width: 768px) 100vw, 900px"
        />
      </div>
    </section>
  );
}
