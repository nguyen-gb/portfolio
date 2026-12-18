"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Mail, MapPin, Moon, Phone, Printer, Sun } from "lucide-react";
import { EDUCATION, EXPERIENCES, IDENTITY, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";
import { useApp } from "@/components/Providers";
import { FlagUKIcon, FlagVNIcon } from "@/components/FlagIcons";
import { useFadedValue } from "./river/motion";

export function Resume({ onReturn }: { onReturn?:()=>void }) {
  const { theme, setTheme, locale:target, setLocale } = useApp();
  const {shown:locale,changing}=useFadedValue(target);

  const standaloneProjects = PROJECTS.filter(
    (p) => p.id === "onlyspeak" || p.id === "nhcinema"
  );

  return (
    <div className="resume min-h-screen bg-[var(--bg)] px-4 py-10 text-[var(--ink)] sm:px-6 lg:px-8"
      data-changing={changing}>
      {/* Top Action Bar (hidden when printing) */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          onNavigate={onReturn ? e=>{e.preventDefault();onReturn();} : undefined}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{locale === "en" ? "Back to Portfolio" : "Quay lại Portfolio"}</span>
        </Link>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] p-1">
            <button
              type="button"
              onClick={() => setTheme("light")}
              aria-label="Light mode"
              className={`flex h-7 w-7 items-center justify-center rounded-full ${
                theme === "light" ? "bg-amber-500/20 text-amber-600" : "text-[var(--ink-muted)]"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              aria-label="Dark mode"
              className={`flex h-7 w-7 items-center justify-center rounded-full ${
                theme === "dark" ? "bg-sky-400/20 text-sky-300" : "text-[var(--ink-muted)]"
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] p-1">
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-label="English"
              className={`flex h-7 w-7 items-center justify-center rounded-full ${
                target === "en" ? "ring-2 ring-[var(--accent)]" : "opacity-55"
              }`}
            >
              <FlagUKIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setLocale("vi")}
              aria-label="Tiếng Việt"
              className={`flex h-7 w-7 items-center justify-center rounded-full ${
                target === "vi" ? "ring-2 ring-[var(--accent)]" : "opacity-55"
              }`}
            >
              <FlagVNIcon className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>{locale === "en" ? "Print / Save PDF" : "In / Lưu PDF"}</span>
          </button>
        </div>
      </div>

      {/* Print-Friendly Paper Sheet */}
      <article className="print-container mx-auto max-w-4xl border border-[var(--line)] bg-[var(--bg-elevated)] p-8 sm:p-14">
        <header className="border-b border-[var(--line)] pb-6">
          <h1 className="font-serif text-4xl font-normal tracking-tight text-[var(--ink)]">
            {IDENTITY.name[locale]}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-[var(--accent)]">
            {IDENTITY.title[locale]}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              {IDENTITY.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              {IDENTITY.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {IDENTITY.location[locale]}
            </span>
            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
            >
              github.com/nguyen-gb <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={IDENTITY.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
            >
              linkedin.com/in/nguyentran1604 <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {locale === "en" ? "Summary" : "Tóm tắt năng lực"}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {locale === "en"
              ? "Results-driven Fullstack Software Engineer with strong expertise in building scalable web architectures and real-time AI systems using Python (FastAPI), React, Next.js, and PostgreSQL. Proven track record in engineering high-throughput GenAI platforms (~500 req/s), sub-2s latency Voice AI telephony pipelines, and enterprise RAG systems."
              : "Kỹ sư Fullstack có thế mạnh xây dựng kiến trúc web chịu tải cao và hệ thống AI thời gian thực với Python (FastAPI), React, Next.js và PostgreSQL. Có kinh nghiệm thực chiến vận hành nền tảng GenAI ~500 req/s, tổng đài Voice AI độ trễ <2 giây và hệ thống RAG doanh nghiệp."}
          </p>
        </section>

        {/* Experience */}
        <section className="mt-8">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {locale === "en" ? "Work Experience" : "Kinh nghiệm làm việc"}
          </h2>
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="mt-3 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-sans text-base font-semibold text-[var(--ink)]">
                    {exp.company}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)]">{exp.role[locale]}</p>
                </div>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {exp.period[locale]}
                </span>
              </div>

              {exp.tracks.map((track) => (
                <div key={track.name} className="space-y-1.5">
                  <div className="text-sm font-semibold text-[var(--ink)]">
                    {track.name}{" "}
                    <span className="font-mono text-xs font-normal text-[var(--ink-muted)]">
                      | {track.stack.join(", ")}
                    </span>
                  </div>
                  <ul className="space-y-1 pl-4 text-sm text-[var(--ink-secondary)]">
                    {track.bullets[locale].map((b) => (
                      <li key={b} className="list-disc">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </section>

        {/* Projects */}
        <section className="mt-8">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {locale === "en" ? "Selected Projects" : "Dự án tiêu biểu"}
          </h2>
          <div className="mt-3 space-y-5">
            {standaloneProjects.map((p) => (
              <div key={p.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans text-sm font-semibold text-[var(--ink)]">{p.title}</h3>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {p.role[locale]}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                  {p.stack.join(" · ")}
                </p>
                <ul className="mt-2 space-y-1 pl-4 text-sm text-[var(--ink-secondary)]">
                  {p.highlights[locale].map((h) => (
                    <li key={h} className="list-disc">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-8">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {locale === "en" ? "Technical Skills" : "Kỹ năng kỹ thuật"}
          </h2>
          <div className="mt-3 grid gap-2.5 text-sm">
            {SKILL_GROUPS.map((g) => (
              <div key={g.id} className="grid gap-1 sm:grid-cols-12">
                <div className="font-semibold text-[var(--ink)] sm:col-span-4">
                  {g.title[locale]}
                </div>
                <div className="text-[var(--ink-secondary)] sm:col-span-8">
                  {g.skills.join(", ")}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Languages */}
        <section className="mt-8 border-t border-[var(--line)] pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-sans text-sm font-semibold text-[var(--ink)]">
                {EDUCATION.school[locale]}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)]">
                {EDUCATION.major[locale]} · GPA: {EDUCATION.gpa}
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--ink-muted)]">{EDUCATION.period}</span>
          </div>
          <p className="mt-2 text-xs text-[var(--ink-muted)]">{EDUCATION.languages[locale]}</p>
        </section>
      </article>
    </div>
  );
}
