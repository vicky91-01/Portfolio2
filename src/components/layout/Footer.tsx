import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { profile } from "@/data/profile";

const SOCIALS = [
  {
    href: profile.links.github,
    label: "GitHub profile",
    Icon: Github,
    external: true,
    hover: "hover:border-foreground/40 hover:text-foreground hover:bg-white/[0.06]",
  },
  {
    href: profile.links.linkedin,
    label: "LinkedIn profile",
    Icon: Linkedin,
    external: true,
    hover: "hover:border-sky-400/40 hover:text-sky-400 hover:bg-sky-400/10",
  },
  {
    href: profile.links.leetcode,
    label: "LeetCode profile",
    Icon: Code2,
    external: true,
    hover: "hover:border-amber-400/40 hover:text-amber-400 hover:bg-amber-400/10",
  },
  {
    href: `mailto:${profile.email}`,
    label: "Send an email",
    Icon: Mail,
    external: false,
    hover: "hover:border-primary-light/50 hover:text-primary-light hover:bg-primary/10",
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-display text-lg font-semibold text-foreground">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.role}</p>
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ href, label, Icon, external, hover }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 hover:-translate-y-0.5 ${hover}`}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>&copy; {year} {profile.name}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
