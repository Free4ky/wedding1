"use client";

import { useEffect, useState } from "react";

type InvitationScrollNavProps = {
  slideCount: number;
  slideIds: number[];
};

export function InvitationScrollNav({
  slideCount,
  slideIds
}: InvitationScrollNavProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = slideIds
      .map((id) => document.getElementById(`slide-${id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const match = /^slide-(\d+)$/.exec(id);
          if (!match) return;
          const idx = slideIds.indexOf(Number(match[1]));
          if (idx >= 0) setActive(idx);
        });
      },
      { root: null, rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [slideIds]);

  const goTo = (index: number) => {
    const id = slideIds[index];
    const el = document.getElementById(`slide-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      className="invitation-nav"
      aria-label="Быстрый переход между экранами приглашения"
    >
      {Array.from({ length: slideCount }, (_, i) => (
        <button
          key={slideIds[i] ?? i}
          type="button"
          className={`invitation-nav__dot${i === active ? " is-active" : ""}`}
          aria-current={i === active ? "true" : undefined}
          aria-label={`Экран ${i + 1} из ${slideCount}`}
          onClick={() => goTo(i)}
        />
      ))}
    </nav>
  );
}
