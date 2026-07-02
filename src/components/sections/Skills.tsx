"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Skills() {
  const categories = Object.entries(profile.skills);

  return (
    <Section
      id="skills"
      eyebrow="~/skills"
      title="Toolbox"
      description="The languages, frameworks, and fundamentals I reach for most."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(([category, items], i) => (
          <Reveal key={category} delay={i * 0.06}>
            <div className="h-full rounded-2xl border border-border bg-white/[0.03] p-6 backdrop-blur-xl">
              <h3 className="font-mono text-xs uppercase tracking-widest text-primary-light">{category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -2, scale: 1.04 }}
                    transition={{ duration: 0.15 }}
                    className="rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:border-primary-light/50 hover:bg-white/[0.06]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
