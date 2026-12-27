"use client";

import { useState } from "react";
import { useLang } from "@/lib/lang-context";
import { profile } from "@/data/profile";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

const field =
  "border border-line bg-transparent px-3 py-2 outline-none transition-colors focus:border-accent";

const emptyForm = { name: "", email: "", subject: "", message: "", "bot-field": "" };

export function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // Netlify Forms recibe el POST en el HTML estático que declara el formulario.
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "contacto",
          ...form,
          subject: form.subject || t.contact.subjectOptions[0],
        }).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setForm(emptyForm);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          cmd="./contact.sh"
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <Reveal>
          <form onSubmit={handleSubmit} className="card grid gap-5 p-6 md:grid-cols-2">
            {/* Trampa para bots: una persona no ve este campo. */}
            <input
              name="bot-field"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form["bot-field"]}
              onChange={(e) => setForm({ ...form, "bot-field": e.target.value })}
              className="hidden"
            />

            <label className="flex flex-col gap-1 text-sm text-muted">
              --{t.contact.name.toLowerCase()}
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={`${field} text-fg`}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm text-muted">
              --{t.contact.email.toLowerCase()}
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={`${field} text-fg`}
              />
            </label>

            <label className="flex flex-col gap-1 text-sm text-muted md:col-span-2">
              --{t.contact.subject.toLowerCase()}
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={`${field} text-fg`}
              >
                {t.contact.subjectOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-bg">
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm text-muted md:col-span-2">
              --{t.contact.message.toLowerCase()}
              <textarea
                required
                rows={5}
                placeholder={t.contact.messagePlaceholder}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} text-fg`}
              />
            </label>

            <button
              type="submit"
              disabled={status === "sending"}
              className="border border-accent px-6 py-3 font-bold text-accent transition-colors hover:bg-accent hover:text-bg disabled:opacity-50 md:col-span-2"
            >
              &gt; {status === "sending" ? t.contact.sending : t.contact.submit}
            </button>

            <p role="status" className="text-sm text-accent empty:hidden md:col-span-2">
              {status === "sent" && t.contact.success}
              {status === "error" && t.contact.error}
            </p>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <p className="mb-2 text-sm text-muted"># {t.contact.directly}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={`mailto:${profile.email}`} className="hover:text-accent">
              [{profile.email}]
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent">
              [github]
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">
              [linkedin]
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
