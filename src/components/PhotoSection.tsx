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

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2
      }
    );

    observer.observe(node);

    return () => {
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
