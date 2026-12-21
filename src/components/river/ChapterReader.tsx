"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { reducedMotion, useFadedValue, useLayer } from "./motion";
import { ArrowUpRight, Check, Copy, Mail, Phone, X } from "lucide-react";
import { CloudMark, WindArrow } from "./Ornaments";
import { EDUCATION, CHAPTERS, EXPERIENCES, IDENTITY, PROJECTS, SKILL_GROUPS, UI_COPY,
  type ChapterId, type ProjectItem } from "@/data/portfolio";
import { useApp } from "@/components/Providers";
import "./reader.css";

interface ChapterReaderProps {
  open: boolean;
  activeChapterId: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
  onClose: () => void;
}

function Project({ project }: { project: ProjectItem }) {
  const { locale } = useApp();
  const en = locale === "en";
  return (
    <article>
      <h3>{project.title}</h3>
      <strong className="project-credit">
        <span>{project.affiliation[locale]}</span>
        <span>{project.role[locale]}</span>
      </strong>
      <p>{project.summary[locale]}</p>
      <div className="reader-links">
        <strong>{project.headlineMetric}</strong>
        {project.links.map(({ url, label }) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
            {label[locale]}<ArrowUpRight size={15}/>
          </a>
        ))}
      </div>
      <details>
        <summary>{en ? "How I built it" : "Cách mình triển khai"}</summary>
        <p>{project.problem[locale]}</p>
        <ul>{project.highlights[locale].map(item => <li key={item}>{item}</li>)}</ul>
        <small>{project.stack.join(" · ")}</small>
      </details>
    </article>
  );
}

function Profile() {
  const { locale } = useApp();
  const en = locale === "en";
  return (
    <article>
      <h3>{en ? "Fullstack & AI Systems Engineer" : "Kỹ sư Fullstack & Hệ thống AI"}</h3>
      <p>{en
        ? "I’m based in Ho Chi Minh City. At ZiniSoft, I build chatbots that search company knowledge bases and voice agents that can handle interruptions during a call."
        : "Mình sống và làm việc tại TP. Hồ Chí Minh. Ở ZiniSoft, mình xây dựng chatbot tra cứu tài liệu doanh nghiệp và trợ lý tổng đài AI có thể xử lý khi người gọi ngắt lời."}</p>
      <p>{en
        ? "Outside work, I created OnlySpeak, an English practice app that gives feedback on individual sounds without saving voice recordings to disk."
        : "Ngoài công việc ở ZiniSoft, mình phát triển OnlySpeak, ứng dụng luyện phát âm tiếng Anh giúp người học sửa từng âm mà không lưu bản ghi xuống đĩa."}</p>
      <dl className="proofs">
        {UI_COPY.hero.proofs.map(proof => (
          <div key={proof.value}><dt>{proof.label[locale]}</dt><dd>{proof.value}</dd></div>
        ))}
      </dl>
      <div className="reader-links">
        <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16}/></a>
        <a href={"mailto:" + IDENTITY.email}>{en ? "Email me" : "Gửi email"} <ArrowUpRight size={16}/></a>
      </div>
    </article>
  );
}

function Career({ onSelectChapter }: Pick<ChapterReaderProps, "onSelectChapter">) {
  const { locale } = useApp();
  return (
    <>
      {EXPERIENCES.map(job => (
        <article key={job.id}>
          <strong>{job.period[locale]}</strong>
          <h3>{job.role[locale]}</h3>
          <div>{job.company}</div>
          <p>{job.summary[locale]}</p>
          <div className="reader-links">
            <button type="button" onClick={() => onSelectChapter("enterprise-ai")}>
              {locale === "en" ? "Explore projects at ZiniSoft" : "Xem dự án tại ZiniSoft"}
              <WindArrow />
            </button>
          </div>
        </article>
      ))}
      <article>
        <strong>{EDUCATION.period} · GPA {EDUCATION.gpa}</strong>
        <h3>{EDUCATION.school[locale]}</h3>
        <div>{EDUCATION.major[locale]}</div>
        <p>{EDUCATION.languages[locale]}</p>
      </article>
    </>
  );
}

function Contact() {
  const { locale } = useApp();
  const en = locale === "en";
  const [result, setResult] = useState("");
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(""), 2500);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setResult(value);
    } catch {
      setResult("error");
    }
  }

  return (
    <>
      <article>
        <p>{UI_COPY.contact.subtitle[locale]}</p>
        {[
          { icon: Mail, value: IDENTITY.email, href: "mailto:" + IDENTITY.email },
          { icon: Phone, value: IDENTITY.phone, href: "tel:" + IDENTITY.phone.replaceAll(" ", "") },
        ].map(({ icon: Icon, value, href }) => (
          <div className="contact-line" key={value}>
            <a href={href}><Icon size={16}/>{value}</a>
            <button type="button" aria-label={(en ? "Copy " : "Sao chép ") + value} onClick={() => copy(value)}>
              {result === value ? <Check size={17}/> : <Copy size={17}/>}
            </button>
          </div>
        ))}
        <div role="status">
          {result === "error" ? (en ? "Select the text to copy it manually." : "Hãy chọn nội dung để sao chép thủ công.")
            : result && UI_COPY.contact.copied[locale]}
        </div>
        <div className="reader-links">
          <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16}/></a>
          <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16}/></a>
        </div>
      </article>
      <article>
        <h3>{en ? "Technical skills" : "Kỹ năng chuyên môn"}</h3>
        {SKILL_GROUPS.map(group => (
          <details key={group.id}>
            <summary>{group.title[locale]}</summary>
            <p>{group.skills.join(" · ")}</p>
          </details>
        ))}
      </article>
    </>
  );
}

export function ChapterReader({ open, activeChapterId, onSelectChapter, onClose }: ChapterReaderProps) {
  const { theme } = useApp();
  const {ref:dialog,present}=useLayer<HTMLDialogElement>(open);
  useLayoutEffect(()=>{
    if(!present) return;
    const element=dialog.current!;
    const owner=element.closest("main");
    element.showModal();
    return ()=>{
      element.close();
      owner?.querySelector<HTMLElement>(".chapter:not([inert]) .primary")?.focus({preventScroll:true});
    };
  },[dialog,present]);

  if(!present) return null;
  return (
    <dialog ref={dialog} aria-labelledby="reader-heading" className="reader" data-night={theme==="dark"}
      data-open={open}
      onCancel={event=>{event.preventDefault();onClose();}}
      onClick={event=>{if(event.target===event.currentTarget) onClose();}}>
      <ReaderPage activeChapterId={activeChapterId} onSelectChapter={onSelectChapter} onClose={onClose}/>
    </dialog>
  );
}

function ReaderPage({activeChapterId:chapter,onSelectChapter,onClose}:Omit<ChapterReaderProps,"open">) {
  const { locale } = useApp();
  const {shown:activeChapterId,changing}=useFadedValue(chapter);
  const page=useRef<HTMLDivElement>(null);
  const previousHeight=useRef(0);
  const i = CHAPTERS.findIndex(item => item.id === activeChapterId);
  const current = CHAPTERS[i];
  const requested=CHAPTERS.findIndex(item=>item.id===chapter);
  const prev = CHAPTERS[(requested + CHAPTERS.length - 1) % CHAPTERS.length];
  const next = CHAPTERS[(requested + 1) % CHAPTERS.length];
  const en = locale === "en";

  useLayoutEffect(()=>{
    const element=page.current!;
    if(changing){
      previousHeight.current=element.offsetHeight;
      return;
    }
    const from=previousHeight.current;
    previousHeight.current=0;
    if(!from || reducedMotion()) return;
    const height=element.offsetHeight;
    if(from===height) return;
    const resize=element.animate([{height:from+"px"},{height:height+"px"}],
      {duration:300,easing:"cubic-bezier(.22,.8,.25,1)"});
    return ()=>resize.cancel();
  },[changing,activeChapterId]);

  return (
    <div ref={page} className="reader-page" data-changing={changing}>
      <header>
        <span><CloudMark/>{current.shortLabel[locale]}</span>
        <button type="button" aria-label={en ? "Close details" : "Đóng chi tiết"} onClick={onClose}><X size={20}/></button>
      </header>
      <div className="reader-body" key={activeChapterId}>
        <div className="reader-cover">
          <h2 id="reader-heading" aria-live="polite">{current.title[locale]}</h2>
        </div>
        <div className="reader-text">
          {current.id === "intro" && <Profile/>}
          {current.id === "contact" && <Contact/>}
          {current.id === "experience" && <Career onSelectChapter={onSelectChapter}/>}
          {(current.id === "products" || current.id === "enterprise-ai") &&
            PROJECTS.filter(p => p.category === (current.id === "products" ? "products" : "ai-voice"))
              .map(p => <Project key={p.id} project={p}/>)}
        </div>
      </div>
      <footer>
        <button type="button" onClick={() => onSelectChapter(prev.id)}><WindArrow back/><span>{CHAPTERS.at(i-1)!.shortLabel[locale]}</span></button>
        <button type="button" onClick={() => onSelectChapter(next.id)}><span>{CHAPTERS[(i+1)%CHAPTERS.length].shortLabel[locale]}</span><WindArrow/></button>
      </footer>
    </div>
  );
}
