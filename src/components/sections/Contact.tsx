"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import type { ContactFormState } from "@/types";

type Status = "idle" | "sending" | "success" | "error";

const initialForm: ContactFormState = { name: "", email: "", message: "" };

// Optional: wire up EmailJS (https://www.emailjs.com) to send messages silently
// without opening the visitor's email app. Replace all three placeholders below
// with your real Service ID, Template ID, and Public Key — until then, the form
// falls back to opening a pre-filled email automatically, which needs no setup
// and always works.
const EMAILJS_SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";
const EMAILJS_CONFIGURED = [EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY].every(
  (value) => !value.startsWith("YOUR_")
);

export function Contact() {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<ContactFormState>>({});
  const [deliveredVia, setDeliveredVia] = useState<"emailjs" | "mailto" | null>(null);

  function validate(values: ContactFormState) {
    const next: Partial<ContactFormState> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Please enter a valid email.";
    if (values.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    return next;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("sending");

    if (EMAILJS_CONFIGURED) {
      try {
        const emailjs = (await import("@emailjs/browser")).default;
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: form.name,
            from_email: form.email,
            message: form.message,
            to_email: profile.email,
          },
          { publicKey: EMAILJS_PUBLIC_KEY }
        );
        setDeliveredVia("emailjs");
        setStatus("success");
        setForm(initialForm);
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    // Fallback: no EmailJS keys configured yet, so open a pre-filled email
    // instead. This always works and needs zero setup.
    try {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setDeliveredVia("mailto");
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="~/contact"
      title="Let's build something"
      description="Open to Software Engineer and AI/ML roles, internships, and interesting collaborations."
    >
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
        <div className="space-y-6 lg:col-span-2">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-4 rounded-2xl border border-border bg-white/[0.03] p-5 backdrop-blur-xl transition-colors hover:border-primary-light/40"
          >
            <Mail size={18} className="text-primary-light" />
            <div>
              <p className="text-xs text-muted">Email</p>
              <p className="text-sm font-medium text-foreground">{profile.email}</p>
            </div>
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-4 rounded-2xl border border-border bg-white/[0.03] p-5 backdrop-blur-xl transition-colors hover:border-primary-light/40"
          >
            <Phone size={18} className="text-primary-light" />
            <div>
              <p className="text-xs text-muted">Phone</p>
              <p className="text-sm font-medium text-foreground">{profile.phone}</p>
            </div>
          </a>
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-white/[0.03] p-5 backdrop-blur-xl">
            <MapPin size={18} className="text-primary-light" />
            <div>
              <p className="text-xs text-muted">Location</p>
              <p className="text-sm font-medium text-foreground">{profile.currentLocation}</p>
              <p className="text-xs text-muted">Permanent: {profile.location}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 lg:col-span-3">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary-light/60"
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle size={12} /> {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary-light/60"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle size={12} /> {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className="w-full resize-none rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary-light/60"
              placeholder="What are you building?"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle size={12} /> {errors.message}
              </p>
            )}
          </div>

          <Button type="submit" variant="primary" disabled={status === "sending"} icon={<Send size={15} />}>
            {status === "sending" ? (
              <span className="flex items-center gap-2">
                <Loader2 size={15} className="animate-spin" /> Sending...
              </span>
            ) : (
              "Send Message"
            )}
          </Button>

          <AnimatePresence>
            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-sm text-emerald-400"
                role="status"
              >
                <CheckCircle2 size={16} />
                {deliveredVia === "emailjs"
                  ? "Message sent — I'll get back to you soon."
                  : "Your email app should now be open with the message ready to send."}
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-sm text-red-400"
                role="status"
              >
                <AlertCircle size={16} /> Something went wrong — please email me directly instead.
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </Section>
  );
}
