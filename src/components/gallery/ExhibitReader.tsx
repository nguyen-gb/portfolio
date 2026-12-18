"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  X,
} from "lucide-react";
import {
  EDUCATION,
  EXHIBITS,
  EXPERIENCES,
  IDENTITY,
  PROJECTS,
  SKILL_GROUPS,
  type ExhibitId,
} from "@/data/portfolio";
import { useApp } from "@/components/Providers";

interface ExhibitReaderProps {
  open: boolean;
  activeExhibitId: ExhibitId;
  onSelectExhibit: (id: ExhibitId) => void;
  onClose: () => void;
}

export function ExhibitReader({
  open,
  activeExhibitId,
  onSelectExhibit,
  onClose,
}: ExhibitReaderProps) {
  const { theme, locale, copyToClipboard } = useApp();
  const isDark = theme === "dark";
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const currentIdx = EXHIBITS.findIndex((e) => e.id === activeExhibitId);
  const exhibit = EXHIBITS[currentIdx] ?? EXHIBITS[0];
  const prevExhibit = EXHIBITS[(currentIdx - 1 + EXHIBITS.length) % EXHIBITS.length];
  const nextExhibit = EXHIBITS[(currentIdx + 1) % EXHIBITS.length];

  const omnichannel = PROJECTS.find((p) => p.id === "omnichannel-ai")!;
  const voicebot = PROJECTS.find((p) => p.id === "voicebot-callcenter")!;
  const onlyspeak = PROJECTS.find((p) => p.id === "onlyspeak")!;
  const nhcinema = PROJECTS.find((p) => p.id === "nhcinema")!;

  const handleCopy = (val: string, field: "email" | "phone", label: string) => {
    copyToClipboard(val, label);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const panelClass = isDark
    ? "border-white/15 bg-[#171920]/94 text-[#f5f3ee]"
    : "border-[#cfc9bc] bg-[#faf8f4]/97 text-[#090909]";
  const borderSub = isDark ? "border-white/10" : "border-[#dcd7cc]";
  const inkPrimary = isDark ? "text-[#f5f3ee]" : "text-[#090909]";
  const inkBody = isDark ? "text-[#d4d1c9]" : "text-[#1F1E1B]";
  const inkMuted = isDark ? "text-[#9c9990]" : "text-[#4A4842]";
  const accentText = isDark ? "text-[#ee785b]" : "text-[#b8381e]";
  const cardBtn = isDark
    ? "border-white/12 bg-[#1d1f26] hover:border-white/30"
    : "border-[#d6d3ca] bg-white hover:border-[#111111]";

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          key="exhibit-reader"
          data-reader-panel="true"
          initial={{ opacity: 0, x: 28, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 28, y: 8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto fixed bottom-20 left-3 right-3 z-30 flex max-h-[54dvh] flex-col overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl lg:bottom-24 lg:left-auto lg:right-6 lg:top-20 lg:max-h-none lg:w-[410px] ${panelClass}`}
          aria-label="Exhibit details"
        >
          {/* Header */}
          <div className={`flex items-start justify-between gap-3 border-b px-5 py-3.5 ${borderSub}`}>
            <div>
              <div className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${accentText}`}>
                {exhibit.eyebrow[locale]}
              </div>
              <h2 className={`mt-0.5 font-sans text-lg font-semibold tracking-tight ${inkPrimary}`}>
                {exhibit.title[locale]}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Hide details panel"
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                isDark
                  ? "border-white/15 text-[#c8c5bd] hover:border-white hover:text-white"
                  : "border-[#d6d3ca] text-[#52504a] hover:border-[#111111] hover:text-[#111111]"
              }`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Smooth Cross-Fade Body */}
          <div className={`flex-1 overflow-y-auto px-5 py-4 text-sm leading-relaxed ${inkBody}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeExhibitId}-${locale}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-4"
              >
                {activeExhibitId === "intro" && (
                  <>
                    <p className={`font-serif text-base leading-relaxed ${inkPrimary}`}>
                      {locale === "en"
                        ? "Fullstack Software Engineer building ~500 req/s GenAI platforms, sub-2s Voice AI telephony, and resilient Next.js / FastAPI systems."
                        : "Kỹ sư Fullstack xây dựng nền tảng GenAI ~500 req/s, Voice AI tổng đài <2 giây và hệ thống Next.js / FastAPI chịu tải cao."}
                    </p>

                    <div className={`grid grid-cols-3 gap-2 border-y py-3.5 ${borderSub}`}>
                      <div>
                        <div className={`font-mono text-[10px] uppercase ${inkMuted}`}>GenAI Peak</div>
                        <div className={`mt-0.5 font-sans text-lg font-bold ${inkPrimary}`}>
                          ~500 req/s
                        </div>
                      </div>
                      <div>
                        <div className={`font-mono text-[10px] uppercase ${inkMuted}`}>RAG &amp; Voice</div>
                        <div className={`mt-0.5 font-sans text-lg font-bold ${accentText}`}>
                          &lt; 2s
                        </div>
                      </div>
                      <div>
                        <div className={`font-mono text-[10px] uppercase ${inkMuted}`}>Daily Convs</div>
                        <div className={`mt-0.5 font-sans text-lg font-bold ${inkPrimary}`}>
                          10,000+
                        </div>
                      </div>
                    </div>

                    <div className={`space-y-1 text-xs ${inkBody}`}>
                      <div>
                        <strong className={inkPrimary}>ZiniSoft (ZINI):</strong> Fullstack Developer · Jul 2023–Present
                      </div>
                      <div>
                        <strong className={inkPrimary}>HCMUTE:</strong> Software Technology · GPA {EDUCATION.gpa}
                      </div>
                      <div>
                        <strong className={inkPrimary}>
                          {locale === "en" ? "Location:" : "Khu vực:"}
                        </strong>{" "}
                        {IDENTITY.location[locale]}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectExhibit("enterprise-ai")}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-opacity hover:opacity-85 ${
                          isDark ? "bg-[#f5f3ee] text-[#111111]" : "bg-[#111111] text-[#faf8f4]"
                        }`}
                      >
                        <span>{locale === "en" ? "Explore AI Systems" : "Xem Hệ thống AI"}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <Link
                        href="/resume"
                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium ${
                          isDark
                            ? "border-white/20 text-[#f5f3ee] hover:border-white"
                            : "border-[#c9c5ba] text-[#111111] hover:border-[#111111]"
                        }`}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{locale === "en" ? "Print CV" : "Bản in CV"}</span>
                      </Link>
                    </div>
                  </>
                )}

                {activeExhibitId === "enterprise-ai" && (
                  <>
                    {[omnichannel, voicebot].map((proj) => (
                      <div
                        key={proj.id}
                        className={`space-y-2 border-b pb-3.5 last:border-b-0 last:pb-0 ${borderSub}`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className={`font-sans text-sm font-semibold ${inkPrimary}`}>
                            {proj.title}
                          </h3>
                          <span className={`shrink-0 font-mono text-[11px] font-semibold ${accentText}`}>
                            {proj.headlineMetric}
                          </span>
                        </div>
                        <ul className="space-y-1 text-xs">
                          {proj.highlights[locale].slice(0, 2).map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#c84b31]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className={`font-mono text-[10px] ${inkMuted}`}>
                          {proj.stack.slice(0, 6).join(" · ")}
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {activeExhibitId === "products" && (
                  <>
                    {[onlyspeak, nhcinema].map((proj) => (
                      <div
                        key={proj.id}
                        className={`space-y-2 border-b pb-3.5 last:border-b-0 last:pb-0 ${borderSub}`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className={`font-sans text-sm font-semibold ${inkPrimary}`}>
                            {proj.title}
                          </h3>
                          <span className={`shrink-0 font-mono text-[11px] font-semibold ${accentText}`}>
                            {proj.headlineMetric}
                          </span>
                        </div>
                        <ul className="space-y-1 text-xs">
                          {proj.highlights[locale].slice(0, 2).map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#c84b31]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-3 pt-0.5">
                          {proj.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold underline decoration-[#c84b31] underline-offset-4 hover:opacity-80 ${inkPrimary}`}
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {activeExhibitId === "experience" && (
                  <>
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id} className={`space-y-2 border-b pb-3.5 ${borderSub}`}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className={`font-sans text-sm font-semibold ${inkPrimary}`}>
                            {exp.company}
                          </h3>
                          <span className={`font-mono text-[10px] ${inkMuted}`}>
                            {exp.period[locale]}
                          </span>
                        </div>
                        <div className={`text-xs font-medium ${accentText}`}>
                          {exp.role[locale]} · {exp.location[locale]}
                        </div>
                        <ul className="space-y-1 text-xs">
                          <li>• {exp.tracks[0].bullets[locale][0]}</li>
                          <li>• {exp.tracks[0].bullets[locale][1]}</li>
                          <li>• {exp.tracks[1].bullets[locale][0]}</li>
                        </ul>
                      </div>
                    ))}

                    <div className="space-y-1">
                      <div className={`font-mono text-[10px] uppercase tracking-wider ${inkMuted}`}>
                        {locale === "en" ? "Education & Languages" : "Học vấn & Ngoại ngữ"}
                      </div>
                      <div className={`text-sm font-semibold ${inkPrimary}`}>
                        {EDUCATION.school[locale]}
                      </div>
                      <div className="text-xs">
                        {EDUCATION.major[locale]} · GPA{" "}
                        <strong className={`font-mono ${inkPrimary}`}>{EDUCATION.gpa}</strong> (
                        {EDUCATION.period})
                      </div>
                      <p className={`text-[11px] ${inkMuted}`}>{EDUCATION.languages[locale]}</p>
                    </div>
                  </>
                )}

                {activeExhibitId === "contact" && (
                  <>
                    <div className={`space-y-1.5 border-b pb-3.5 ${borderSub}`}>
                      <div className={`font-mono text-[10px] uppercase tracking-wider ${inkMuted}`}>
                        {locale === "en" ? "Core Stack" : "Năng lực cốt lõi"}
                      </div>
                      {SKILL_GROUPS.map((g) => (
                        <div key={g.id} className="text-xs">
                          <span className={`font-semibold ${inkPrimary}`}>{g.title[locale]}: </span>
                          <span className={`font-mono text-[10.5px] ${inkBody}`}>
                            {g.skills.slice(0, 6).join(" · ")}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(IDENTITY.email, "email", "Email")}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left transition-colors ${cardBtn}`}
                      >
                        <div>
                          <div className={`font-mono text-[9.5px] ${inkMuted}`}>
                            {copiedField === "email" ? "COPIED ✓" : "EMAIL"}
                          </div>
                          <div className={`font-mono text-xs font-medium ${inkPrimary}`}>
                            {IDENTITY.email}
                          </div>
                        </div>
                        {copiedField === "email" ? (
                          <Check className={`h-3.5 w-3.5 ${accentText}`} />
                        ) : (
                          <Copy className={`h-3.5 w-3.5 ${accentText}`} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(IDENTITY.phone, "phone", "Phone")}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left transition-colors ${cardBtn}`}
                      >
                        <div>
                          <div className={`font-mono text-[9.5px] ${inkMuted}`}>
                            {copiedField === "phone" ? "COPIED ✓" : "PHONE / ZALO"}
                          </div>
                          <div className={`font-mono text-xs font-medium ${inkPrimary}`}>
                            {IDENTITY.phone}
                          </div>
                        </div>
                        {copiedField === "phone" ? (
                          <Check className={`h-3.5 w-3.5 ${accentText}`} />
                        ) : (
                          <Copy className={`h-3.5 w-3.5 ${accentText}`} />
                        )}
                      </button>

                      <div className="flex flex-wrap gap-3.5 pt-0.5 font-mono text-xs font-medium">
                        <a
                          href={IDENTITY.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 hover:opacity-80 ${inkPrimary}`}
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <a
                          href={IDENTITY.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 hover:opacity-80 ${inkPrimary}`}
                        >
                          <span>LinkedIn</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <Link
                          href="/resume"
                          className={`inline-flex items-center gap-1 hover:underline ${accentText}`}
                        >
                          <span>Print CV</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Prev / Next Stepper */}
          <div
            className={`flex items-center justify-between border-t px-5 py-2.5 ${borderSub} ${
              isDark ? "bg-[#191b22]/80" : "bg-[#efede6]/75"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectExhibit(prevExhibit.id)}
              className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-colors ${inkBody} hover:opacity-80`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{prevExhibit.shortLabel[locale]}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectExhibit(nextExhibit.id)}
              className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-colors ${inkPrimary} hover:opacity-80`}
            >
              <span>{nextExhibit.shortLabel[locale]}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
