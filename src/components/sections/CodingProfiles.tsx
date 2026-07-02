import { ArrowUpRight, Code2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function CodingProfiles() {
  return (
    <Section
      id="profiles"
      eyebrow="~/profiles"
      title="Where I practice"
      description="450+ problems solved across these platforms — and counting."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {profile.codingProfiles.map((p, i) => (
          <Reveal key={p.platform} delay={i * 0.06}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
              <GlassCard className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <Code2 size={20} className="text-primary-light" aria-hidden="true" />
                  <ArrowUpRight size={16} className="text-muted transition-transform group-hover:translate-x-0.5" />
                </div>
                <div className="mt-6">
                  <p className="font-display text-base font-semibold text-foreground">{p.platform}</p>
                  <p className="mt-1 font-mono text-sm text-muted">@{p.handle}</p>
                </div>
              </GlassCard>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
