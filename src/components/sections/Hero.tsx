"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, FileDown, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { GradientBlobs } from "@/components/ui/GradientBlobs";

/** Typing-effect role rotator cycling through the roles list. */
function RoleTyper() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = profile.roles[roleIndex] ?? profile.roles[0] ?? "";
    if (!current) {
      return;
    }
    const speed = deleting ? 35 : 65;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % profile.roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <span className="font-mono text-primary-light">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-blink bg-primary-light align-middle" />
    </span>
  );
}

/** Circular portrait with an animated gradient ring and ambient glow. */
function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto order-first w-52 sm:w-64 lg:order-last lg:w-full lg:max-w-sm"
    >
      <div className="relative aspect-square">
        {/* ambient glow behind the portrait */}
        <div
          aria-hidden="true"
          className="absolute -inset-6 -z-10 animate-float rounded-full bg-gradient-to-br from-primary via-accent to-primary-dark opacity-40 blur-3xl"
        />
        {/* rotating gradient ring */}
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-[spin_12s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,theme(colors.primary.light),theme(colors.accent.light),theme(colors.primary.DEFAULT),theme(colors.primary.light))] opacity-70"
        />
        {/* photo */}
        <div className="absolute inset-[3px] overflow-hidden rounded-full border border-border bg-surface">
          <Image
            src="/profile.png"
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 384px, 256px"
            className="object-cover object-top"
          />
        </div>
        {/* status chip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-surface/90 px-3 py-1.5 font-mono text-[11px] text-muted shadow-glow-sm backdrop-blur-md sm:-bottom-3"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {profile.goal}
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32 sm:pb-24"
      aria-label="Introduction"
    >
      <GradientBlobs />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]"
      />

      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-muted backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              open to Software Engineer &amp; AI/ML roles
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-6xl xl:text-7xl"
            >
              Hi, I&apos;m {profile.name.split(" ")[0]} — I build{" "}
              <span className="bg-gradient-to-r from-primary-light via-accent-light to-primary-light bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-move">
                intelligent, scalable
              </span>{" "}
              software.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 h-7 text-lg sm:text-xl"
            >
              <RoleTyper />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Computer Science undergraduate specializing in AI &amp; ML, with hands-on backend
              and full-stack experience building REST APIs, real-time systems, and clean,
              maintainable architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 flex items-center gap-2 font-mono text-sm text-muted"
            >
              <MapPin size={15} className="shrink-0 text-primary-light" />
              <span>
                Currently in {profile.currentLocation} &middot; Based in {profile.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <ButtonLink href="#projects" variant="primary" icon={<ArrowUpRight size={16} />}>
                View Projects
              </ButtonLink>
              <ButtonLink
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                icon={<FileDown size={16} />}
              >
                Download Resume
              </ButtonLink>
              <ButtonLink href="#contact" variant="ghost">
                Contact Me
              </ButtonLink>
            </motion.div>

            {/* Scroll cue now sits in normal flow so it can never overlap content above it. */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-16 hidden items-center gap-3 lg:flex"
              aria-hidden="true"
            >
              <div className="h-9 w-5 rounded-full border border-border p-1">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                  className="h-1.5 w-1.5 rounded-full bg-primary-light"
                />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                scroll to explore
              </span>
            </motion.div>
          </div>

          <Portrait />
        </div>
      </div>
    </section>
  );
}
