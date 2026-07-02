import { BadgeCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="~/certifications" title="Certifications">
      <div className="grid gap-6 sm:grid-cols-3">
        {profile.certifications.map((cert, i) => (
          <Reveal key={cert.name} delay={i * 0.08}>
            <GlassCard className="flex h-full items-start gap-4">
              <BadgeCheck size={22} className="mt-0.5 shrink-0 text-primary-light" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-semibold leading-snug text-foreground">{cert.name}</p>
                <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
