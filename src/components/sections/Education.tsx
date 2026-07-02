import { GraduationCap, School, BadgeCheck, Hourglass } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

/** Parses a metric string like "CGPA 7.8" or "70.4%" into a 0-100 score for the progress bar. */
function scoreFromMetric(metric: string): number {
  const match = metric.match(/[\d.]+/);
  if (!match) return 0;
  const value = parseFloat(match[0]);
  // CGPA is out of 10, percentages are already out of 100.
  return metric.toLowerCase().includes("cgpa") ? value * 10 : value;
}

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="~/education"
      title="Academic background"
      description="From foundational schooling to a specialization built around AI & Machine Learning."
    >
      <ol className="relative space-y-6 border-l border-border pl-8 sm:pl-10">
        {profile.education.map((item, i) => {
          const isCurrent = i === 0;
          const score = scoreFromMetric(item.metric);
          const Icon = isCurrent ? GraduationCap : School;

          return (
            <Reveal key={item.school} delay={i * 0.08}>
              <li className="relative">
                <span
                  className={`absolute -left-[41px] top-0.5 flex h-7 w-7 items-center justify-center rounded-full border bg-surface sm:-left-[49px] ${
                    isCurrent ? "border-primary-light shadow-glow-sm" : "border-border"
                  }`}
                >
                  <Icon size={14} className="text-primary-light" />
                </span>

                <div className="rounded-2xl border border-border bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:border-primary-light/40 hover:bg-white/[0.05]">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-semibold text-foreground">{item.school}</h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                            isCurrent
                              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                              : "border-border bg-white/[0.03] text-muted"
                          }`}
                        >
                          {isCurrent ? (
                            <>
                              <Hourglass size={10} /> In progress
                            </>
                          ) : (
                            <>
                              <BadgeCheck size={10} /> Completed
                            </>
                          )}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-muted">{item.degree}</p>
                      {item.specialization && (
                        <p className="mt-0.5 text-sm font-medium text-primary-light">{item.specialization}</p>
                      )}
                      {item.period && <p className="mt-1.5 font-mono text-xs text-muted">{item.period}</p>}
                    </div>

                    <div className="flex min-w-[7rem] flex-col items-end gap-1.5">
                      <span className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-xs text-primary-light">
                        {item.metric}
                      </span>
                    </div>
                  </div>

                  {/* Score bar */}
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent-light"
                      style={{ width: `${Math.min(score, 100)}%` }}
                    />
                  </div>
                </div>
              </li>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
