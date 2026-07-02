import { GraduationCap, Cpu, Layers, Target } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

const HIGHLIGHTS = [
  { icon: Cpu, label: "AI & ML", detail: "Specialization track" },
  { icon: Layers, label: "Full Stack", detail: "Django + modern JS" },
  { icon: GraduationCap, label: "B.Tech CSE", detail: "Class of 2027" },
  { icon: Target, label: "450+ Problems", detail: "DSA practice" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="~/about"
      title="Engineering with intent, learning without a ceiling"
      description="A quick look at how I think about building software — and where I'm headed next."
    >
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-3">
          {profile.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="mb-5 text-base leading-relaxed text-muted last:mb-0">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          {HIGHLIGHTS.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08}>
              <GlassCard className="h-full">
                <item.icon size={20} className="text-primary-light" aria-hidden="true" />
                <p className="mt-4 font-display text-lg font-semibold text-foreground">{item.label}</p>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
