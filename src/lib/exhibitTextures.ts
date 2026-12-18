import * as THREE from "three";
import { EXHIBITS, type ExhibitId, type Locale } from "@/data/portfolio";
import type { Theme } from "@/components/Providers";

const W = 1024;
const H = 1360;

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let curY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

export function createExhibitTexture(
  exhibitId: ExhibitId,
  locale: Locale,
  theme: Theme,
  isActive: boolean
): THREE.CanvasTexture {
  const exhibit = EXHIBITS.find((e) => e.id === exhibitId) ?? EXHIBITS[0];
  const isDark = theme === "dark";

  const pal = isDark
    ? {
        bg: "#1A1C22",
        border: isActive ? "#E06A4E" : "#343742",
        rule: "#333642",
        ink: "#FAF8F4",
        secondary: "#D0CDC5",
        muted: "#A3A098",
        card: "#23262F",
        cardAlt: "#111318",
        barBg: "#3D414F",
        accent: "#EE785B",
        invertInk: "#FAF8F4",
      }
    : {
        bg: "#F4F1EA",
        border: isActive ? "#B8381E" : "#D6D1C6",
        rule: "#CFCBC0",
        ink: "#090909",
        secondary: "#1F1E1B",
        muted: "#383631",
        card: "#E8E4DA",
        cardAlt: "#141414",
        barBg: "#B8B2A6",
        accent: "#B8381E",
        invertInk: "#FAF8F4",
      };

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Poster Background & Margin Rule
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = pal.border;
  ctx.lineWidth = isActive ? 5 : 2;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  // Clean Eyebrow Header (no 01/02 numbers)
  ctx.fillStyle = pal.accent;
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillText(exhibit.eyebrow[locale], 84, 116);

  ctx.strokeStyle = pal.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, 150);
  ctx.lineTo(W - 84, 150);
  ctx.stroke();

  // ------------------------------------------------------------------
  // INTRO
  // ------------------------------------------------------------------
  if (exhibitId === "intro") {
    ctx.fillStyle = pal.ink;
    ctx.font = "700 84px 'Plus Jakarta Sans', system-ui, sans-serif";
    const nameY = wrapText(
      ctx,
      locale === "en" ? "Tran Van Nguyen" : "Trần Văn Nguyên",
      84,
      276,
      W - 168,
      94
    );

    ctx.fillStyle = pal.accent;
    ctx.font = "600 31px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("Fullstack Software Engineer · Python / React / AI", 84, nameY + 18);

    ctx.fillStyle = pal.secondary;
    ctx.font = "500 30px 'Plus Jakarta Sans', system-ui, sans-serif";
    wrapText(
      ctx,
      locale === "en"
        ? "Scalable GenAI platforms, sub-2s Voice AI telephony & resilient web architecture."
        : "Nền tảng GenAI chịu tải cao, Voice AI độ trễ <2 giây & web bền vững.",
      84,
      nameY + 84,
      W - 168,
      44
    );

    const proofs = [
      {
        val: "~500 req/s",
        label: locale === "en" ? "PEAK GENAI TRAFFIC" : "LƯU LƯỢNG ĐỈNH GENAI",
        sub: locale === "en" ? "10+ enterprise clients · 7+ channels" : "10+ doanh nghiệp · 7+ kênh",
      },
      {
        val: "< 2s",
        label: locale === "en" ? "RAG & VOICE P95 LATENCY" : "ĐỘ TRỄ RAG & VOICE P95",
        sub: "pgvector HNSW · Asterisk AudioSocket",
      },
      {
        val: "10,000+",
        label: locale === "en" ? "DAILY CONVERSATIONS" : "HỘI THOẠI MỖI NGÀY",
        sub: "AsyncIO · PgBouncer · Celery + ASB",
      },
    ];

    let rowY = 665;
    for (const p of proofs) {
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(84, rowY);
      ctx.lineTo(W - 84, rowY);
      ctx.stroke();

      ctx.fillStyle = pal.ink;
      ctx.font = "700 64px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText(p.val, 84, rowY + 86);

      ctx.fillStyle = pal.accent;
      ctx.font = "700 20px 'JetBrains Mono', monospace";
      ctx.fillText(p.label, 470, rowY + 52);

      ctx.fillStyle = pal.secondary;
      ctx.font = "500 25px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText(p.sub, 470, rowY + 92);

      rowY += 155;
    }

    ctx.fillStyle = pal.muted;
    ctx.font = "600 22px 'JetBrains Mono', monospace";
    ctx.fillText(
      locale === "en"
        ? "HO CHI MINH CITY · ZINISOFT · HCMUTE"
        : "TP. HỒ CHÍ MINH · ZINISOFT · ĐH SPKT",
      84,
      H - 86
    );
  }

  // ------------------------------------------------------------------
  // ENTERPRISE AI
  // ------------------------------------------------------------------
  else if (exhibitId === "enterprise-ai") {
    ctx.fillStyle = pal.ink;
    ctx.font = "700 68px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("GenAI & VoiceBot", 84, 260);

    ctx.fillStyle = pal.secondary;
    ctx.font = "500 30px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(
      locale === "en"
        ? "Production Systems @ ZiniSoft (ZINI)"
        : "Hệ thống Production tại ZiniSoft (ZINI)",
      84,
      320
    );

    ctx.fillStyle = pal.card;
    ctx.fillRect(84, 390, W - 168, 370);
    ctx.fillStyle = pal.accent;
    ctx.fillRect(84, 390, 8, 370);

    ctx.fillStyle = pal.ink;
    ctx.font = "700 34px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("AI Omnichannel RAG", 126, 452);

    ctx.fillStyle = pal.accent;
    ctx.font = "700 44px 'JetBrains Mono', monospace";
    ctx.fillText("-80%+", 740, 456);

    ctx.fillStyle = pal.muted;
    ctx.font = "600 22px 'JetBrains Mono', monospace";
    ctx.fillText(locale === "en" ? "BEFORE (UNPARTITIONED)" : "TRƯỚC TỐI ƯU", 126, 515);
    ctx.fillStyle = pal.barBg;
    ctx.fillRect(126, 532, 640, 34);
    ctx.fillStyle = pal.secondary;
    ctx.font = "700 26px 'JetBrains Mono', monospace";
    ctx.fillText(">10s", 785, 558);

    ctx.fillStyle = pal.ink;
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText("PGVECTOR DAILY PART. + HNSW", 126, 616);
    ctx.fillStyle = pal.accent;
    ctx.fillRect(126, 634, 128, 34);
    ctx.fillStyle = pal.ink;
    ctx.font = "700 30px 'JetBrains Mono', monospace";
    ctx.fillText("<2s", 274, 661);

    ctx.fillStyle = pal.secondary;
    ctx.font = "500 24px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("LangGraph ReAct · Org/Agent RBAC · ~500 req/s", 126, 722);

    ctx.fillStyle = pal.cardAlt;
    ctx.fillRect(84, 815, W - 168, 420);

    ctx.fillStyle = pal.accent;
    ctx.font = "700 21px 'JetBrains Mono', monospace";
    ctx.fillText("ENTERPRISE VOICE AI TELEPHONY", 126, 875);

    ctx.fillStyle = pal.invertInk;
    ctx.font = "700 72px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("p95 < 2000ms", 126, 962);

    const heights = [28, 54, 92, 46, 110, 74, 38, 96, 116, 62, 40, 88, 104, 52, 78, 34, 66, 42];
    for (let i = 0; i < heights.length; i++) {
      const h = heights[i];
      ctx.fillStyle = i % 4 === 1 ? pal.accent : "#EDEAE2";
      ctx.fillRect(128 + i * 42, 1095 - h / 2, 18, h);
    }

    ctx.fillStyle = "#D4D0C6";
    ctx.font = "500 24px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("Asterisk AudioSocket PCM 8kHz · WebRTC VAD · ElevenLabs WS", 126, 1192);
  }

  // ------------------------------------------------------------------
  // PRODUCTS
  // ------------------------------------------------------------------
  else if (exhibitId === "products") {
    ctx.fillStyle = pal.ink;
    ctx.font = "700 62px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("Flagship Products", 84, 254);

    ctx.fillStyle = pal.card;
    ctx.fillRect(84, 318, W - 168, 430);

    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(136, 376, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.ink;
    ctx.font = "700 44px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("OnlySpeak", 162, 390);

    ctx.fillStyle = pal.accent;
    ctx.font = "700 26px 'JetBrains Mono', monospace";
    ctx.fillText("onlyspeak.online", 640, 388);

    ctx.fillStyle = pal.secondary;
    ctx.font = "500 27px 'Plus Jakarta Sans', system-ui, sans-serif";
    wrapText(
      ctx,
      locale === "en"
        ? "AI English Pronunciation & Speaking Coach"
        : "Nền tảng Luyện nói & Chấm phát âm Tiếng Anh AI",
      126,
      448,
      W - 252,
      38
    );

    const waveH = [22, 44, 70, 52, 86, 62, 36, 78, 54, 32, 60, 42, 26];
    for (let i = 0; i < waveH.length; i++) {
      ctx.fillStyle = i === 4 || i === 7 ? pal.accent : pal.ink;
      ctx.fillRect(126 + i * 32, 578 - waveH[i] / 2, 14, waveH[i]);
    }
    ctx.fillStyle = pal.secondary;
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText("16kHz PCM · ZERO-DISK", 575, 586);

    ctx.fillStyle = pal.ink;
    ctx.font = "600 23px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("Next.js 16 · FastAPI · Azure Speech · Gemini AI · IndexedDB", 126, 696);

    ctx.fillStyle = pal.cardAlt;
    ctx.fillRect(84, 796, W - 168, 445);

    ctx.fillStyle = pal.invertInk;
    ctx.font = "700 44px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("NHCinema", 126, 868);

    ctx.fillStyle = pal.accent;
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText("3-REPO ECOSYSTEM", 650, 866);

    ctx.fillStyle = "#D4D0C6";
    ctx.font = "500 26px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(
      locale === "en"
        ? "Web Portal · Operations Admin · React Native Mobile"
        : "Web Đặt vé · Admin Quản trị · Mobile React Native",
      126,
      922
    );

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 8; c++) {
        const sx = 126 + c * 46;
        const sy = 975 + r * 42;
        const locked = (r === 1 && (c === 3 || c === 4)) || (r === 2 && c === 5);
        ctx.fillStyle = locked ? pal.accent : "#383A44";
        ctx.fillRect(sx, sy, 34, 28);
      }
    }
    ctx.fillStyle = pal.invertInk;
    ctx.font = "700 23px 'JetBrains Mono', monospace";
    ctx.fillText("SOCKET.IO SEAT LOCK", 535, 1020);
    ctx.fillStyle = "#C4C0B7";
    ctx.font = "500 21px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(
      locale === "en" ? "Zero race-condition double booking" : "Chống trùng ghế thời gian thực",
      535,
      1058
    );

    ctx.fillStyle = "#D4D0C6";
    ctx.font = "500 23px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("TypeScript · TanStack Query · Ant Design Charts · Vitest + MSW", 126, 1188);
  }

  // ------------------------------------------------------------------
  // EXPERIENCE & EDUCATION
  // ------------------------------------------------------------------
  else if (exhibitId === "experience") {
    ctx.fillStyle = pal.ink;
    ctx.font = "700 62px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(
      locale === "en" ? "Experience & Edu" : "Kinh nghiệm & Học vấn",
      84,
      254
    );

    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(108, 345);
    ctx.lineTo(108, 1020);
    ctx.stroke();

    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(108, 360, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.accent;
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText(locale === "en" ? "JULY 2023 — PRESENT" : "07/2023 — HIỆN TẠI", 152, 368);

    ctx.fillStyle = pal.ink;
    ctx.font = "700 44px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("ZiniSoft Limited (ZINI)", 152, 430);

    ctx.fillStyle = pal.secondary;
    ctx.font = "600 27px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("Fullstack Developer · Ho Chi Minh City", 152, 476);

    ctx.fillStyle = pal.ink;
    ctx.font = "500 25px 'Plus Jakarta Sans', system-ui, sans-serif";
    wrapText(
      ctx,
      locale === "en"
        ? "• Scaled multi-tenant GenAI chatbot (~500 req/s) & pgvector RAG (<2s)."
        : "• Vận hành GenAI đa tenant (~500 req/s) & RAG pgvector (<2s).",
      152,
      540,
      W - 236,
      36
    );
    wrapText(
      ctx,
      locale === "en"
        ? "• Architected sub-2s duplex VoiceBot over Asterisk AudioSocket & ReactFlow."
        : "• Kiến trúc VoiceBot song công <2s qua Asterisk AudioSocket & ReactFlow.",
      152,
      635,
      W - 236,
      36
    );

    ctx.fillStyle = pal.ink;
    ctx.beginPath();
    ctx.arc(108, 780, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.muted;
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText("2020 — 2024", 152, 788);

    ctx.fillStyle = pal.ink;
    ctx.font = "700 38px 'Plus Jakarta Sans', system-ui, sans-serif";
    wrapText(
      ctx,
      locale === "en"
        ? "HCMC Univ. of Technology & Education"
        : "ĐH Sư phạm Kỹ thuật TP.HCM",
      152,
      845,
      W - 236,
      46
    );

    ctx.fillStyle = pal.secondary;
    ctx.font = "500 26px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(
      locale === "en" ? "Major: Software Technology" : "Chuyên ngành: Công nghệ Phần mềm",
      152,
      935
    );

    ctx.fillStyle = pal.card;
    ctx.fillRect(152, 975, 420, 120);
    ctx.fillStyle = pal.muted;
    ctx.font = "700 19px 'JetBrains Mono', monospace";
    ctx.fillText("CUMULATIVE GPA", 182, 1014);
    ctx.fillStyle = pal.ink;
    ctx.font = "700 54px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("3.30 / 4.00", 182, 1072);

    ctx.fillStyle = pal.muted;
    ctx.font = "600 22px 'JetBrains Mono', monospace";
    ctx.fillText(
      locale === "en"
        ? "ENGLISH: TECHNICAL & INTL · VIETNAMESE: NATIVE"
        : "TIẾNG ANH: ĐỌC VIẾT TÀI LIỆU KỸ THUẬT · VIỆT: BẢN NGỮ",
      84,
      H - 86
    );
  }

  // ------------------------------------------------------------------
  // CAPABILITIES & CONTACT
  // ------------------------------------------------------------------
  else {
    ctx.fillStyle = pal.ink;
    ctx.font = "700 62px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(
      locale === "en" ? "Stack & Contact" : "Kỹ năng & Liên hệ",
      84,
      254
    );

    const rows = [
      { k: "AI & SPEECH", v: "LangGraph · OpenAI · Gemini · pgvector · Azure Speech · VAD" },
      { k: "BACKEND", v: "Python · FastAPI · NestJS · AsyncIO · Celery · Asterisk PBX" },
      { k: "FRONTEND", v: "TypeScript · React 19 · Next.js 16 · React Native · ReactFlow" },
      { k: "DATA & CACHE", v: "PostgreSQL · PgBouncer · Asyncpg · Redis · MongoDB · ES" },
      { k: "DEVOPS & QA", v: "Docker · Nginx · Linux · Vitest · Testing Library · MSW" },
    ];

    let y = 335;
    for (const r of rows) {
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(84, y);
      ctx.lineTo(W - 84, y);
      ctx.stroke();

      ctx.fillStyle = pal.accent;
      ctx.font = "700 20px 'JetBrains Mono', monospace";
      ctx.fillText(r.k, 84, y + 48);

      ctx.fillStyle = pal.secondary;
      ctx.font = "600 23px 'Plus Jakarta Sans', system-ui, sans-serif";
      wrapText(ctx, r.v, 285, y + 48, W - 369, 32);

      y += 108;
    }

    ctx.fillStyle = pal.cardAlt;
    ctx.fillRect(84, 920, W - 168, 330);
    ctx.fillStyle = pal.accent;
    ctx.fillRect(84, 920, W - 168, 8);

    ctx.fillStyle = "#C4C0B7";
    ctx.font = "600 20px 'JetBrains Mono', monospace";
    ctx.fillText(
      locale === "en" ? "DIRECT CONNECT · HCMC (UTC+7)" : "LIÊN HỆ TRỰC TIẾP · TP.HCM",
      126,
      982
    );

    ctx.fillStyle = pal.invertInk;
    ctx.font = "700 38px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("vannguyen.tran.164@gmail.com", 126, 1054);

    ctx.fillStyle = "#EDEAE2";
    ctx.font = "600 32px 'JetBrains Mono', monospace";
    ctx.fillText("039 516 2022", 126, 1122);

    ctx.fillStyle = "#C4C0B7";
    ctx.font = "500 22px 'JetBrains Mono', monospace";
    ctx.fillText("github.com/nguyen-gb  ·  linkedin.com/in/nguyentran1604", 126, 1196);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
