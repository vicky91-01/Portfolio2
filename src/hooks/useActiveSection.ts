"use client";

import { useEffect, useState } from "react";
import type { SectionId } from "@/types";

const SECTION_IDS: SectionId[] = [
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "achievements",
  "certifications",
  "profiles",
  "contact",
];

/** Tracks which section is currently in view for nav highlighting. */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id as SectionId);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return active;
}
