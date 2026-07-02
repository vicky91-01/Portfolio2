import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { CheckCircle2 } from "lucide-react";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="~/experience"
      title="Where I've put this into practice"
      description="Real production work, not just coursework."
    >
      <div className="space-y-8">
        {profile.experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1}>
            <GlassCard hover={false} className="sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">{job.role}</h3>
                  <p className="mt-1 text-sm font-medium text-primary-light">{job.company}</p>
                </div>
                <span className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-xs text-muted">
                  {job.duration}
                </span>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">{job.description}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {job.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary-light" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
