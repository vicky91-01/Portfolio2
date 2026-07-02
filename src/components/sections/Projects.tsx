"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight, Database, GraduationCap, MessageCircle, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/** Per-project banner icon and short motif label — stands in for a real screenshot. */
const BANNER: Record<string, { Icon: LucideIcon; motif: string }> = {
  datayatra: { Icon: Database, motif: "SELECT * FROM progress;" },
  "eduveera-platform": { Icon: GraduationCap, motif: "student ⇄ consultant" },
  swiftchat: { Icon: MessageCircle, motif: "ws://live" },
};

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="~/projects"
      title="Things I've built end to end"
      description="Each one shipped with real APIs, real auth, and a UI meant to be used — not just demoed."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {profile.projects.map((project, i) => {
          const banner = BANNER[project.slug];
          const BannerIcon = banner?.Icon;

          return (
          <Reveal key={project.slug} delay={i * 0.08} className={cn(i === 0 && "lg:col-span-2")}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group relative h-full overflow-hidden rounded-2xl border border-border bg-white/[0.03] backdrop-blur-xl transition-colors duration-300 hover:border-primary-light/40"
            >
              {/* Banner */}
              <div
                className={cn(
                  "relative flex h-48 flex-col items-center justify-center overflow-hidden border-b border-border",
                  project.accent === "primary"
                    ? "bg-gradient-to-br from-primary/25 via-surface to-accent/10"
                    : "bg-gradient-to-br from-accent/25 via-surface to-primary/10"
                )}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-grid-pattern bg-[size:32px_32px] opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]"
                />
                {/* Oversized faded monogram for depth */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[7rem] font-bold leading-none text-white/[0.04]"
                >
                  {project.name.slice(0, 2)}
                </span>
                {BannerIcon && (
                  <BannerIcon
                    size={36}
                    className="relative text-primary-light/80 transition-transform duration-500 group-hover:scale-110"
                  />
                )}
                {banner && (
                  <span className="relative mt-3 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-[11px] text-muted backdrop-blur-sm">
                    {banner.motif}
                  </span>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{project.name}</h3>
                    <p className="mt-1 text-sm text-primary-light">{project.tagline}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} source code on GitHub`}
                      className="rounded-full border border-border p-2 text-muted transition-colors hover:border-primary-light/50 hover:text-primary-light"
                    >
                      <Github size={16} />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="rounded-full border border-border p-2 text-muted transition-colors hover:border-primary-light/50 hover:text-primary-light"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {project.features.map((f) => (
                    <li key={f} className="text-xs text-muted before:mr-1.5 before:text-primary-light before:content-['—']">
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
