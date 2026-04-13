"use client";

import { useEffect, useState } from "react";

type InvitationScrollNavProps = {
  sectionIds: readonly string[];
};

export function InvitationScrollNav({ sectionIds }: InvitationScrollNavProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const idx = sectionIds.indexOf(id);
          if (idx >= 0) setActive(idx);
        });
      },
      { root: null, rootMargin: "-35% 0px -35% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sectionIds]);

  const goTo = (index: number) => {
    const id = sectionIds[index];
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const count = sectionIds.length;

  return (
    <nav className="invitation-nav" aria-label="Навигация по разделам страницы">
      {sectionIds.map((id, i) => (
        <button
          key={id}
          type="button"
          className={`invitation-nav__dot${i === active ? " is-active" : ""}`}
          aria-current={i === active ? "true" : undefined}
          aria-label={`Раздел ${i + 1} из ${count}`}
          onClick={() => goTo(i)}
        />
      ))}
    </nav>
  );
}
