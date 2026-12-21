"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, Download, Mail, MapPin, Moon, Phone, Printer, Sun } from "lucide-react";
import { EDUCATION, EXPERIENCES, IDENTITY, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";
import { printProjectStacks, projectBullets, resumeFilename, summary } from "@/data/resume";
import { useApp } from "@/components/Providers";
import { CloudMark, WindArrow } from "./river/Ornaments";
import { useFadedValue } from "./river/motion";
import { ResumeLandscape } from "./ResumeLandscape";
import { LanguageToggle } from "./LanguageToggle";
import "./resume.css";

const projects = PROJECTS.flatMap(p =>
  p.id === "onlyspeak" || p.id === "nhcinema"
    ? [{ ...p, bullets: projectBullets[p.id], printStack: printProjectStacks[p.id] }]
    : []
);

function ResumeLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="cv-link" href={href} target="_blank" rel="noopener noreferrer">
      <span className="cv-link-label">{label}</span>{" "}
      <span className="cv-url">{href}</span>
      <ArrowUpRight size={15} />
    </a>
  );
}

function ResumeTools({ onReturn }: { onReturn?: () => void }) {
  const { theme, toggleTheme, locale } = useApp();
  const en = locale === "en";
  const dark = theme === "dark";
  const back = en ? "Back to Portfolio" : "Quay lại Portfolio";
  const print = en ? "Print resume" : "In CV";
  const filename = resumeFilename(locale);
  const toolbar = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const bar = toolbar.current!;
    const layer = bar.closest(".resume-layer");
    const scroller = layer ?? window;
    function syncBackground() {
      bar.toggleAttribute("data-scrolled", (layer?.scrollTop ?? window.scrollY) > 0);
    }
    syncBackground();
    scroller.addEventListener("scroll", syncBackground, { passive: true });
    return () => scroller.removeEventListener("scroll", syncBackground);
  }, []);

  return (
    <nav ref={toolbar} className="no-print cv-tools" aria-label={en ? "Resume controls" : "Tùy chọn CV"}>
      <Link href="/" aria-label={back} onNavigate={onReturn ? e => { e.preventDefault(); onReturn(); } : undefined}>
        <WindArrow back />
        <span className="cv-wide">{back}</span>
        <span className="cv-compact">Portfolio</span>
      </Link>
      <button type="button" onClick={toggleTheme} aria-label={dark ? "Light mode" : "Dark mode"}
        title={dark ? (en ? "Light mode" : "Giao diện sáng") : (en ? "Dark mode" : "Giao diện tối")}>
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <LanguageToggle />
      <button type="button" onClick={() => window.print()} aria-label={print} title={print}>
        <Printer size={16} />
      </button>
      <a className="cv-download" href={"/cv/" + filename} download={filename}
        aria-label={en ? "Download PDF" : "Tải PDF"}>
        <Download size={16} />
        <span className="cv-wide">{en ? "Download PDF" : "Tải PDF"}</span>
        <span className="cv-compact">PDF</span>
      </a>
    </nav>
  );
}

function Heading({ children, printTitle }: { children: string; printTitle?: string }) {
  return (
    <h2>
      <CloudMark />
      {printTitle ? <><span className="no-print">{children}</span><span className="cv-print-only">{printTitle}</span></> : children}
    </h2>
  );
}

function Details({ stack, printStack, bullets }: { stack: string[]; printStack?: string[]; bullets: string[] }) {
  return (
    <>
      <p className="cv-stack">
        {printStack ? (
          <>
            <span className="no-print">{stack.join(", ")}</span>
            <span className="cv-print-only">{printStack.join(", ")}</span>
          </>
        ) : stack.join(", ")}
      </p>
      <ul>{bullets.map(text => <li key={text}>{text}</li>)}</ul>
    </>
  );
}

export function Resume({ onReturn }: { onReturn?: () => void }) {
  const { locale: target } = useApp();
  const { shown: locale, changing } = useFadedValue(target);
  const en = locale === "en";

  return (
    <div className="resume" data-changing={changing}>
      <ResumeTools onReturn={onReturn} />
      <article className="print-container" lang={locale}>
        <header className="cv-head">
          <ResumeLandscape />
          <h1>{IDENTITY.name[locale]}</h1>
          <p className="cv-role">{IDENTITY.title[locale]}</p>
          <p className="cv-specialty">{IDENTITY.specialty}</p>
          <address className="cv-contact">
            <a href={"tel:" + IDENTITY.phone.replaceAll(" ", "")}><Phone />{IDENTITY.phone}</a>
            <span className="cv-divider"> | </span>
            <a href={"mailto:" + IDENTITY.email}><Mail />{IDENTITY.email}</a>
            <span className="cv-divider"> | </span>
            <span><MapPin />{IDENTITY.location[locale]}</span>
            <div>
              <ResumeLink href={IDENTITY.github} label="GitHub" />
              <ResumeLink href={IDENTITY.linkedin} label="LinkedIn" />
            </div>
          </address>
        </header>

        <section className="cv-summary">
          <Heading printTitle={en ? "Professional Summary" : "Tóm tắt chuyên môn"}>{en ? "Profile" : "Tổng quan"}</Heading>
          <p>{summary[locale]}</p>
        </section>

        <section className="cv-work">
          <Heading printTitle={en ? "Work Experience" : "Kinh nghiệm làm việc"}>{en ? "Experience" : "Kinh nghiệm"}</Heading>
          <div>
            {EXPERIENCES.map(exp => (
              <div key={exp.id}>
                <div className="cv-line">
                  <h3>{exp.company}</h3>
                  <span><span className="cv-divider"> | </span>{exp.period[locale]}</span>
                </div>
                <p className="cv-position">{exp.role[locale]}</p>
                {exp.tracks.map(track => (
                  <div className="cv-track" key={track.name}>
                    <h4>{track.name}</h4>
                    <Details stack={track.stack} bullets={track.bullets[locale]} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="cv-education">
          <Heading>{en ? "Education" : "Học vấn"}</Heading>
          <div>
            <div className="cv-line">
              <h3>{EDUCATION.school[locale]}</h3>
              <span><span className="cv-divider"> | </span>{EDUCATION.period}</span>
            </div>
            <p>{EDUCATION.major[locale]} · GPA: {EDUCATION.gpa}</p>
            <h2 className="cv-languages-title">{en ? "Languages" : "Ngôn ngữ"}</h2>
            <p>{EDUCATION.languages[locale]}</p>
          </div>
        </section>

        <section className="cv-projects">
          <Heading printTitle={en ? "Selected Projects" : "Dự án tiêu biểu"}>{en ? "Projects" : "Dự án"}</Heading>
          <div>
            {projects.map(p => (
              <div className="cv-track" key={p.id}>
                <h3>{p.title}</h3>
                <div className="cv-line">
                  <p className="cv-position">{p.role[locale]}<span className="cv-divider"> | {p.affiliation[locale]}</span></p>
                  <div className="cv-project-links">
                    {p.links.map(link => (
                      <ResumeLink key={link.url} href={link.url} label={p.id === "onlyspeak" ? "Website" : link.label[locale]} />
                    ))}
                  </div>
                </div>
                <Details stack={p.stack} printStack={p.printStack} bullets={p.bullets[locale]} />
              </div>
            ))}
          </div>
        </section>

        <section className="cv-skills">
          <Heading printTitle={en ? "Technical Skills" : "Kỹ năng chuyên môn"}>{en ? "Skills" : "Kỹ năng"}</Heading>
          <dl>
            {SKILL_GROUPS.map(group => (
              <div key={group.id}>
                <dt>{group.title[locale]}<span className="cv-divider">: </span></dt>
                <dd>{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </div>
  );
}
