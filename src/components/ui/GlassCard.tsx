import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
}

/** Reusable glassmorphism card used across projects, skills, and profile tiles. */
export function GlassCard({ children, hover = true, className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300",
        hover && "hover:-translate-y-1 hover:border-primary-light/40 hover:bg-white/[0.05] hover:shadow-glow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
