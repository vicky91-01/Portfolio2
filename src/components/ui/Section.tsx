import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { SectionId } from "@/types";

interface SectionProps {
  id: SectionId;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Standard section shell used across the page.
 * Eyebrow uses a terminal-command style (`~/section`) to reinforce the
 * developer identity of the page instead of decorative numbering.
 */
export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("relative py-24 sm:py-32 scroll-mt-24", className)} aria-labelledby={`${id}-heading`}>
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-sm text-primary-light">{eyebrow}</span>
          <h2 id={`${id}-heading`} className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
