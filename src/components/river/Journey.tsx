"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Resume } from "@/components/Resume";
import { useApp } from "@/components/Providers";
import { CHAPTERS, IDENTITY, type ChapterId } from "@/data/portfolio";
import { ChapterReader } from "./ChapterReader";
import { Sound } from "./Sound";
import { Opening } from "./Opening";
import { CloudMark, MountainMark, WindArrow } from "./Ornaments";
import { useFadedValue, useLayer } from "./motion";
import "./journey.css";

const stories = {
  "enterprise-ai": {
    en: ["Enterprise AI", "Voice &", "language.", "At ZiniSoft, I build AI agents that answer questions and take calls. I cut search time from over 10 seconds to under 2 across a platform handling 10,000+ conversations a day.", "Explore AI systems"],
    vi: ["AI doanh nghiệp", "Giọng nói &", "ngôn ngữ.", "Tại ZiniSoft, mình phát triển trợ lý AI trả lời tin nhắn và cuộc gọi. Mình giảm thời gian truy xuất từ hơn 10 giây xuống dưới 2 giây trên nền tảng xử lý hơn 10.000 hội thoại mỗi ngày.", "Xem hệ thống AI"],
  },
  products: {
    en: ["Selected projects", "OnlySpeak &", "NHCinema.", "I brought speech analysis to English practice with OnlySpeak. For NHCinema, I built real-time seat reservations across web and mobile.", "View projects"],
    vi: ["Dự án tiêu biểu", "OnlySpeak &", "NHCinema.", "Với OnlySpeak, mình đưa công nghệ phân tích giọng nói vào việc luyện phát âm. Với NHCinema, mình đồng bộ ghế đặt theo thời gian thực trên web và điện thoại.", "Xem dự án"],
  },
  experience: {
    en: ["Experience", "From campus", "to ZiniSoft.", "I joined ZiniSoft in July 2023 while studying Software Technology at HCMUTE. Today I work across the stack, from live audio streams to visual tools for designing conversations.", "Work & education"],
    vi: ["Kinh nghiệm", "Từ giảng đường", "đến ZiniSoft.", "Mình gia nhập ZiniSoft tháng 7/2023 khi còn học tại ĐH Sư phạm Kỹ thuật TP.HCM. Hiện mình làm việc từ tầng xử lý âm thanh trực tiếp đến giao diện thiết kế hội thoại.", "Công việc & học vấn"],
  },
  contact: {
    en: ["Get in touch", "Let’s build", "together.", "I’m open to full-stack, Python backend and AI engineering opportunities.", "Contact & skills"],
    vi: ["Liên hệ", "Cùng mình", "hợp tác.", "Mình sẵn sàng trao đổi về các cơ hội Fullstack, Backend Python và kỹ thuật AI.", "Liên hệ & kỹ năng"],
  },
};

function RippleCue({en,end,target}:{en:boolean;end:boolean;target:ChapterId}) {
  const label=end ? (en?"Back to the beginning":"Về đầu hành trình") : (en?"Next chapter":"Chương tiếp theo");
  return (
    <a className="ripple-cue" href={"#"+target} aria-label={label} title={label}>
      <svg viewBox="0 0 88 56" width="88" height="56" aria-hidden="true" fill="none" stroke="currentColor">
        <ellipse cx="44" cy="42" rx="32" ry="5"/>
        <ellipse cx="44" cy="42" rx="32" ry="5"/>
        <g className={end?"returning":undefined}>
          <path d="M34 20 Q40 23 44 29 Q48 23 54 20" strokeWidth="1.8" strokeLinecap="round"/>
        </g>
      </svg>
    </a>
  );
}

function CloudLine() {
  return (
    <svg className="cloud-line" viewBox="0 0 200 24" aria-hidden="true">
      <path d="M1 16h36c12 0 12-6 20-6 3 0 5 1 7 3 2-6 8-10 15-10 5 0 10 3 10 7 0 5-7 6-8 2-.5-2 2-3 3-2"/>
      <path d="M55 19h34c11 0 11-5 20-5h7c4 0 5-4 9-4 2 0 4 1 5 2 3-6 12-8 17-3 2 2 2 5-1 6-3 1-5-2-3-3"/>
      <path d="M149 12c6-2 8 4 16 4h34M97 22h22m11-3h36" opacity=".78"/>
    </svg>
  );
}

function LakeControls({covered}:{covered:boolean}) {
  const { locale, theme, toggleTheme, toggleLocale } = useApp();
  const en=locale==="en", dark=theme==="dark";
  const cv=en?"View CV":"Xem CV";
  const language=en?"Chuyển sang tiếng Việt":"Switch to English";
  const light=dark ? (en?"Light mode":"Giao diện sáng") : (en?"Dark mode":"Giao diện tối");
  return (
    <>
      <div className="sky-tools">
        <button className="language" type="button" onClick={toggleLocale} aria-label={language} title={language}>
          <span key={locale}>{en?"VI":"EN"}</span>
        </button>
        <button className="lighting" type="button" onClick={toggleTheme} aria-label={light} title={light}>
          {dark ? <Sun size={23}/> :
            <svg viewBox="0 0 26 26" width="25" height="25" aria-hidden="true">
              <path d="M12 3a10 10 0 1 0 11 13A10 10 0 0 1 12 3Z"/>
              <path d="M19 1q0 5-4 5 4 0 4 5 0-5 4-5-4 0-4-5Z" fill="currentColor" stroke="none"/>
            </svg>}
        </button>
        <Link className="cv" href="/resume" aria-label={cv} title={cv} prefetch={false}
          onNavigate={event=>{
            // Keep the running scene and the original scroll history entry.
            // A direct visit or a new tab still loads the standalone CV.
            event.preventDefault();
            if(location.pathname!=="/resume") history.pushState(null,"","/resume");
          }}>
          CV
        </Link>
        <CloudLine/>
      </div>
      <Sound en={en} covered={covered}/>
    </>
  );
}

export function Journey() {
  const { locale:target, theme } = useApp();
  const {shown:locale,changing}=useFadedValue(target);
  const en=locale==="en";
  const resumeOpen=usePathname()==="/resume";
  const resume=useLayer<HTMLDivElement>(resumeOpen);
  const [active,setActive]=useState(0);
  const [loading,setLoading]=useState(true);
  const [showOpening,setShowOpening]=useState(true);
  const [reader,setReader]=useState<ChapterId|null>(null);
  const root=useRef<HTMLElement>(null);
  const canvas=useRef<HTMLCanvasElement>(null);
  const progress=useRef(0);
  const resumePosition=useRef<number|null>(null);
  const end=active===CHAPTERS.length-1;

  useLayoutEffect(()=>{
    if(resumeOpen){
      setReader(null);
      resumePosition.current??=progress.current;
      resume.ref.current?.focus({preventScroll:true});
    } else if(resumePosition.current!==null) {
      // Printing and rotating a phone can change the document height.
      // Restore the fractional chapter before the lake becomes visible.
      const top=resumePosition.current*root.current!.offsetHeight/CHAPTERS.length;
      window.scrollTo({top,behavior:"instant"});
      if(!resume.present){
        resumePosition.current=null;
        root.current?.querySelector<HTMLElement>(".cv")?.focus({preventScroll:true});
      }
    }
  },[resumeOpen,resume.present,resume.ref]);

  useEffect(()=>{
    if(loading) return;
    const timer=window.setTimeout(()=>setShowOpening(false),1000);
    return ()=>window.clearTimeout(timer);
  },[loading]);

  useEffect(()=>{
    const container=root.current!;
    const sections=Array.from(container.querySelectorAll<HTMLElement>(".chapter"));
    let pause:number;
    function measure(){
      // Next can reset scroll after detaching the old route but before cleanup.
      const height=container.offsetHeight;
      if(!height) return;
      const p=resumePosition.current??Math.max(0,Math.min(sections.length-1,window.scrollY/(height/sections.length)));
      progress.current=p;
      container.style.setProperty("--veil",String(.52+.48*Math.min(1,p)));
      setActive(Math.round(p));
      // If the user stops midway through a dissolve, restore a legible chapter
      // without forcing a scroll or changing the camera position.
      window.clearTimeout(pause);
      const nearest=String(Math.round(p));
      if(Math.abs(p-Math.round(p))<=1/3) delete container.dataset.rest;
      else if(container.dataset.rest!==nearest){
        delete container.dataset.rest;
        pause=window.setTimeout(()=>{container.dataset.rest=nearest;},180);
      }

      sections.forEach((section,i)=>{
        const offset=i-p;
        section.style.setProperty("--distance",String(Math.abs(offset)));
        section.style.setProperty("--offset",String(offset));
      });
    }
    measure();
    window.addEventListener("resize",measure);
    window.addEventListener("scroll",measure,{passive:true});
    let disposed=false;
    let release:(()=>void)|undefined;
    // A slow GPU or a missing asset must never lock the visitor out.
    let revealFrame=0;
    const timeout=window.setTimeout(()=>setLoading(false),2500);
    function reveal(){
      document.fonts.ready.then(()=>{
        if(disposed) return;
        // Leave a paint between the first WebGL frame and the reveal.
        revealFrame=requestAnimationFrame(()=>{
          revealFrame=requestAnimationFrame(()=>{
            window.clearTimeout(timeout);
            setLoading(false);
          });
        });
      });
    }
    import("@/lib/river/scene").then(({createRiver})=>{
      if(!disposed) release=createRiver(canvas.current!,progress,reveal);
    }).catch(()=>{
      if(disposed) return;
      canvas.current!.hidden=true;
      reveal();
    });
    return ()=>{
      disposed=true;
      cancelAnimationFrame(revealFrame);
      window.clearTimeout(timeout);
      window.clearTimeout(pause);
      release?.();
      window.removeEventListener("resize",measure);
      window.removeEventListener("scroll",measure);
    };
  },[]);

  useEffect(()=>{
    function onKey(e:KeyboardEvent) {
      if(e.altKey||e.ctrlKey||e.metaKey) return;
      if(resume.present) {
        if(e.key==="Escape" && !e.repeat && resumeOpen) leaveResume();
        return;
      }
      const delta=e.key==="ArrowRight" ? 1 : e.key==="ArrowLeft" ? -1 : 0;
      const number=Number(e.key);
      if(!delta&&!(number>=1&&number<=5)) return;
      e.preventDefault();
      const index=reader ? CHAPTERS.findIndex(chapter=>chapter.id===reader) : active;
      const next=CHAPTERS[delta ? (index+delta+5)%5 : number-1].id;
      if(reader) show(next);
      else document.getElementById(next)?.scrollIntoView();
    }
    window.addEventListener("keydown",onKey);
    return ()=>window.removeEventListener("keydown",onKey);
  },[reader,active,resumeOpen,resume.present]);

  function show(id:ChapterId) {
    setReader(id);
    if(reader && reader!==id) {
      document.getElementById(id)?.scrollIntoView({behavior:"instant"});
    }
    history.replaceState(null,"","#"+id);
  }

  function leaveResume(){
    if(location.pathname==="/resume") history.back();
  }

  return (
    <>
    <main ref={root} className="journey" data-scene={active} data-late={active>=3} data-theme={theme}
      data-loading={loading} data-changing={changing} inert={resume.present}
      data-cv={resume.present ? (resumeOpen ? "open" : "closing") : undefined}>
      {showOpening && <Opening/>}
      <div className="landscape" aria-hidden="true">
        <div className="still" style={{
          "--wide": `url(/river/${CHAPTERS[active].scene}-wide${theme==="dark"?"-night":""}.webp)`,
          "--tall": `url(/river/${CHAPTERS[active].scene}-tall${theme==="dark"?"-night":""}.webp)`
        } as CSSProperties}/>
        <canvas ref={canvas} data-theme={theme} data-covered={resumeOpen}/>
        <div className="atmosphere" />
      </div>

      {CHAPTERS.map(({id},i)=>{
        const story=id==="intro"?null:stories[id][locale];
        return (
          <section className="chapter" id={id} key={id} aria-labelledby={id+"-title"} inert={active!==i}>
            <div className="chapter-copy">
              <p className="chapter-eyebrow">
                <CloudMark/>
                {story ? story[0] : en?"Fullstack & AI Systems Engineer":"Kỹ sư Fullstack & Hệ thống AI"}
              </p>
              {story ? (
                <>
                  <h2 id={id+"-title"}>{story[1]}<br/><em>{story[2]}</em></h2>
                  <p className="story">{story[3]}</p>
                </>
              ):(
                <>
                  <h1 id="intro-title">{en?"Tran Van":"Trần Văn"}<br/><em>{en?"Nguyen":"Nguyên"}</em><span>.</span></h1>
                  <p className="place"><MountainMark/>{IDENTITY.location[locale]}</p>
                </>
              )}
              <div className="actions">
                <button type="button" onClick={()=>show(id)} className="primary" aria-haspopup="dialog">
                  {story?story[4]:en?"About me":"Về mình"}
                  <WindArrow/>
                </button>
              </div>
            </div>
          </section>
        );
      })}
      <LakeControls covered={resumeOpen}/>
      <RippleCue en={en} end={end} target={CHAPTERS[end?0:active+1].id}/>
      <ChapterReader activeChapterId={reader??CHAPTERS[active].id} open={!!reader} onSelectChapter={show} onClose={()=>setReader(null)}/>
    </main>
    {resume.present && (
      <div className="resume-layer" ref={resume.ref} data-open={resumeOpen} role="dialog"
        aria-modal="true" aria-label="CV" tabIndex={-1}>
        <Resume onReturn={leaveResume}/>
      </div>
    )}
    </>
  );
}
