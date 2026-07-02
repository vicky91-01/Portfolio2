import { Trophy } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="~/achievements" title="Milestones along the way">
      <div className="grid gap-6 sm:grid-cols-3">
        {profile.achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <GlassCard className="h-full">
              <Trophy size={20} className="text-primary-light" aria-hidden="true" />
              <p className="mt-4 font-display text-base font-semibold leading-snug text-foreground">
                {item.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
