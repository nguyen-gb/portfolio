export type Locale = "en" | "vi";

export type ExhibitId =
  | "intro"
  | "enterprise-ai"
  | "products"
  | "experience"
  | "contact";

export interface ExhibitPanel {
  id: ExhibitId;
  index: string;
  x: number;
  shortLabel: Record<Locale, string>;
  eyebrow: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  posterStat: string;
  posterStatLabel: Record<Locale, string>;
  posterLines: Record<Locale, string[]>;
}

export const EXHIBITS: ExhibitPanel[] = [
  {
    id: "intro",
    index: "01",
    x: -4.4,
    shortLabel: { en: "Profile", vi: "Hồ sơ" },
    eyebrow: { en: "FULLSTACK & AI SYSTEMS", vi: "FULLSTACK & HỆ THỐNG AI" },
    title: { en: "Tran Van Nguyen", vi: "Trần Văn Nguyên" },
    subtitle: {
      en: "Building real-time AI systems & resilient web architecture.",
      vi: "Kiến trúc hệ thống AI thời gian thực & web bền vững.",
    },
    posterStat: "~500 req/s",
    posterStatLabel: { en: "PEAK GENAI THROUGHPUT", vi: "LƯU LƯỢNG ĐỈNH GENAI" },
    posterLines: {
      en: [
        "Python (FastAPI) · React / Next.js · PostgreSQL",
        ">10s → <2s RAG via pgvector Daily Partition + HNSW",
        "p95 < 2000ms Duplex Voice AI · 10,000+ Daily Convs",
      ],
      vi: [
        "Python (FastAPI) · React / Next.js · PostgreSQL",
        "RAG >10s → <2s với pgvector Phân vùng & HNSW",
        "Voice AI p95 < 2000ms · 10.000+ Hội thoại/ngày",
      ],
    },
  },
  {
    id: "enterprise-ai",
    index: "02",
    x: -2.2,
    shortLabel: { en: "Enterprise AI", vi: "AI Doanh nghiệp" },
    eyebrow: { en: "ZINISOFT PRODUCTION", vi: "HỆ THỐNG ZINISOFT" },
    title: { en: "GenAI & VoiceBot", vi: "GenAI & VoiceBot" },
    subtitle: {
      en: "Multi-tenant Omnichannel RAG & Sub-2s Telephony AI.",
      vi: "Chatbot đa kênh đa tenant & Tổng đài Voice AI <2s.",
    },
    posterStat: "p95 < 2000ms",
    posterStatLabel: { en: "DUPLEX VOICE AI LATENCY", vi: "ĐỘ TRỄ VOICE AI SONG CÔNG" },
    posterLines: {
      en: [
        "Omnichannel: 10+ Clients · 7+ Channels · LangGraph ReAct",
        "VoiceBot: Asterisk AudioSocket PCM 8kHz · WebRTC VAD",
        "ElevenLabs WS Pool · AMI Auto-Dialer · ReactFlow",
      ],
      vi: [
        "Omnichannel: 10+ DN · 7+ Kênh · LangGraph ReAct",
        "VoiceBot: Asterisk AudioSocket PCM 8kHz · WebRTC VAD",
        "ElevenLabs WS Pool · AMI Auto-Dialer · ReactFlow",
      ],
    },
  },
  {
    id: "products",
    index: "03",
    x: 0,
    shortLabel: { en: "Products", vi: "Sản phẩm" },
    eyebrow: { en: "FLAGSHIP BUILDS", vi: "SẢN PHẨM TIÊU BIỂU" },
    title: { en: "OnlySpeak & NHCinema", vi: "OnlySpeak & NHCinema" },
    subtitle: {
      en: "AI Speech EdTech Platform & Multi-Platform Booking.",
      vi: "Nền tảng luyện nói AI & Hệ sinh thái đặt vé đa nền tảng.",
    },
    posterStat: "onlyspeak.online",
    posterStatLabel: { en: "LIVE PRODUCTION PRODUCT", vi: "SẢN PHẨM ĐANG VẬN HÀNH" },
    posterLines: {
      en: [
        "OnlySpeak: Next.js 16 · FastAPI · 16kHz PCM · Azure Speech",
        "Zero-disk audio · Gemini AI · Offline IndexedDB Sync",
        "NHCinema: Web + Admin + Expo · Socket.IO Seat Lock",
      ],
      vi: [
        "OnlySpeak: Next.js 16 · FastAPI · 16kHz PCM · Azure Speech",
        "Không lưu audio · Gemini AI · Đồng bộ IndexedDB",
        "NHCinema: Web + Admin + Expo · Khóa ghế Socket.IO",
      ],
    },
  },
  {
    id: "experience",
    index: "04",
    x: 2.2,
    shortLabel: { en: "Experience", vi: "Kinh nghiệm" },
    eyebrow: { en: "TRACK RECORD", vi: "QUÁ TRÌNH CÔNG TÁC" },
    title: { en: "Experience & Edu", vi: "Kinh nghiệm & Học vấn" },
    subtitle: {
      en: "ZiniSoft Limited (2023–Present) & HCMUTE (GPA 3.30).",
      vi: "ZiniSoft (2023–Hiện tại) & ĐH SPKT TP.HCM (GPA 3.30).",
    },
    posterStat: "3.30 / 4.00",
    posterStatLabel: { en: "HCMUTE · SOFTWARE TECH", vi: "ĐH SPKT · CÔNG NGHỆ PM" },
    posterLines: {
      en: [
        "ZiniSoft Limited (ZINI) · Fullstack Developer · Jul 2023–Now",
        "HCMC Univ. of Technology & Education (2020–2024)",
        "English: Reading & Writing Proficiency · Vietnamese: Native",
      ],
      vi: [
        "ZiniSoft Limited (ZINI) · Fullstack Developer · 07/2023–Nay",
        "ĐH Sư phạm Kỹ thuật TP.HCM (2020–2024)",
        "Tiếng Anh: Đọc viết tài liệu kỹ thuật · Tiếng Việt: Bản ngữ",
      ],
    },
  },
  {
    id: "contact",
    index: "05",
    x: 4.4,
    shortLabel: { en: "Stack & Contact", vi: "Kỹ năng & Liên hệ" },
    eyebrow: { en: "CAPABILITIES & CONNECT", vi: "NĂNG LỰC & KẾT NỐI" },
    title: { en: "Stack & Contact", vi: "Kỹ năng & Liên hệ" },
    subtitle: {
      en: "5 Technical Domains · Direct Email, Phone & Links.",
      vi: "5 Nhóm công nghệ cốt lõi · Email, SĐT & Hồ sơ trực tiếp.",
    },
    posterStat: "HCMC · UTC+7",
    posterStatLabel: { en: "OPEN TO COLLABORATION", vi: "SẴN SÀNG HỢP TÁC" },
    posterLines: {
      en: [
        "vannguyen.tran.164@gmail.com · 039 516 2022",
        "github.com/nguyen-gb · linkedin.com/in/nguyentran1604",
        "AI/Speech · FastAPI · Next.js · PostgreSQL · Docker",
      ],
      vi: [
        "vannguyen.tran.164@gmail.com · 039 516 2022",
        "github.com/nguyen-gb · linkedin.com/in/nguyentran1604",
        "AI/Speech · FastAPI · Next.js · PostgreSQL · Docker",
      ],
    },
  },
];

export type ProjectId =
  | "omnichannel-ai"
  | "voicebot-callcenter"
  | "onlyspeak"
  | "nhcinema";

export interface ProjectMetric {
  label: Record<Locale, string>;
  value: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  category: "ai-voice" | "products";
  categoryLabel: Record<Locale, string>;
  title: string;
  headlineMetric: string;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  organization: string;
  summary: Record<Locale, string>;
  problem: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  constraints: Record<Locale, string[]>;
  metrics: ProjectMetric[];
  stack: string[];
  links: ProjectLink[];
}

export interface SkillGroup {
  id: string;
  title: Record<Locale, string>;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  location: Record<Locale, string>;
  summary: Record<Locale, string>;
  tracks: {
    name: string;
    stack: string[];
    bullets: Record<Locale, string[]>;
  }[];
}

export const IDENTITY = {
  name: {
    en: "Tran Van Nguyen",
    vi: "Trần Văn Nguyên",
  },
  title: {
    en: "Fullstack Software Engineer (Python / React / AI Systems)",
    vi: "Kỹ sư Phần mềm Fullstack (Python / React / AI Systems)",
  },
  location: {
    en: "Ho Chi Minh City, Vietnam",
    vi: "TP. Hồ Chí Minh, Việt Nam",
  },
  phone: "039 516 2022",
  email: "vannguyen.tran.164@gmail.com",
  github: "https://github.com/nguyen-gb",
  linkedin: "https://www.linkedin.com/in/nguyentran1604",
  onlyspeak: "https://onlyspeak.online/",
};

export const UI_COPY = {
  nav: {
    work: { en: "Work", vi: "Dự án" },
    experience: { en: "Experience", vi: "Kinh nghiệm" },
    capabilities: { en: "Capabilities", vi: "Kỹ năng" },
    contact: { en: "Contact", vi: "Liên hệ" },
    resume: { en: "Resume", vi: "Hồ sơ CV" },
  },
  hero: {
    eyebrow: {
      en: "Ho Chi Minh City · Fullstack & AI Systems Engineer",
      vi: "TP. Hồ Chí Minh · Kỹ sư Fullstack & Hệ thống AI",
    },
    intro: {
      en: "I design and ship high-throughput GenAI platforms, sub-2s duplex Voice AI telephony pipelines, and resilient React / Next.js applications from protocol level to interface.",
      vi: "Tôi thiết kế và vận hành các nền tảng GenAI chịu tải cao, hệ thống Voice AI tổng đài độ trễ dưới 2 giây và ứng dụng React / Next.js tinh gọn từ tầng giao thức đến trải nghiệm người dùng.",
    },
    ctaWork: { en: "Selected Work", vi: "Dự án tiêu biểu" },
    proofs: [
      {
        value: "~500 req/s",
        label: { en: "Peak GenAI Traffic", vi: "Lưu lượng đỉnh GenAI" },
        note: {
          en: "10+ enterprise clients · 7+ channels",
          vi: "10+ khách hàng doanh nghiệp · 7+ kênh",
        },
      },
      {
        value: "< 2s",
        label: { en: "RAG & Voice Latency", vi: "Độ trễ RAG & Voice" },
        note: {
          en: "pgvector HNSW (>10s → <2s) · Voice p95",
          vi: "pgvector HNSW (>10s → <2s) · Voice p95",
        },
      },
      {
        value: "10,000+",
        label: { en: "Daily Conversations", vi: "Hội thoại mỗi ngày" },
        note: {
          en: "Async pooling · Multi-tenant RBAC",
          vi: "Async pooling · Phân quyền đa tenant",
        },
      },
    ],
  },
  work: {
    eyebrow: { en: "01 — Selected Work", vi: "01 — Dự án tiêu biểu" },
    heading: {
      en: "Systems engineered for throughput, low latency, and clarity.",
      vi: "Những hệ thống được chế tác cho hiệu năng cao và sự mạch lạc.",
    },
    hint: {
      en: "Select any index row to unfold its architecture & engineering breakdown.",
      vi: "Chọn từng dòng để mở rộng phân tích kiến trúc và chi tiết kỹ thuật.",
    },
    filters: {
      all: { en: "All (4)", vi: "Tất cả (4)" },
      aiVoice: { en: "AI & Voice", vi: "AI & Voice" },
      products: { en: "Fullstack & Mobile", vi: "Fullstack & Mobile" },
    },
  },
  experience: {
    eyebrow: { en: "02 — Experience", vi: "02 — Kinh nghiệm" },
    heading: {
      en: "Production engineering track record.",
      vi: "Kinh nghiệm thực chiến.",
    },
    quote: {
      en: "“From TCP binary PCM frames to pixel-accurate web interfaces — every layer matters.”",
      vi: "“Từ từng gói TCP binary PCM đến giao diện web sắc nét — mọi tầng hệ thống đều đáng được chăm chút.”",
    },
    educationLabel: { en: "Education & Languages", vi: "Học vấn & Ngoại ngữ" },
  },
  capabilities: {
    eyebrow: { en: "03 — Capabilities", vi: "03 — Năng lực kỹ thuật" },
    heading: {
      en: "End-to-end technical discipline.",
      vi: "Hệ sinh thái công nghệ làm chủ.",
    },
  },
  contact: {
    eyebrow: { en: "04 — Contact", vi: "04 — Kết nối" },
    clickCopy: { en: "Click address to copy", vi: "Nhấn để sao chép email" },
    copied: { en: "Copied to clipboard", vi: "Đã sao chép vào bộ nhớ tạm" },
    subtitle: {
      en: "Open to Fullstack, Backend Python, and AI Systems Engineering opportunities.",
      vi: "Sẵn sàng trao đổi về các cơ hội Fullstack, Backend Python và AI Systems Engineer.",
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "omnichannel-ai",
    index: "01",
    category: "ai-voice",
    categoryLabel: { en: "Enterprise GenAI", vi: "GenAI Doanh nghiệp" },
    title: "AI Omnichannel Chatbot Platform",
    headlineMetric: "~500 req/s · <2s RAG",
    role: { en: "Fullstack Developer", vi: "Fullstack Developer" },
    period: { en: "Jul 2023 — Present", vi: "07/2023 — Hiện tại" },
    organization: "ZiniSoft Limited Company (ZINI)",
    summary: {
      en: "Multi-tenant GenAI platform serving 10+ enterprise clients and 10,000+ daily conversations across 7+ channels (WhatsApp, Zalo, Messenger, LiveChat, LINE).",
      vi: "Nền tảng GenAI đa tenant phục vụ 10+ doanh nghiệp với 10.000+ hội thoại/ngày trên 7+ kênh (WhatsApp, Zalo, Messenger, LiveChat, LINE).",
    },
    problem: {
      en: "Unpartitioned vector growth pushed pgvector retrieval past 10 seconds, while multi-tenant workloads required strict IDOR prevention and zero-hallucination guardrails.",
      vi: "Dữ liệu vector tăng nhanh khiến truy vấn pgvector chậm hơn 10 giây, đồng thời mô hình đa tenant đòi hỏi chống rò rỉ dữ liệu (IDOR) và kiểm soát ảo giác AI.",
    },
    highlights: {
      en: [
        "Engineered enterprise RAG with pgvector daily table partitioning and HNSW indexing, cutting average query response time from >10s to <2s (80%+ speedup) with zero manual DB maintenance.",
        "Built LangGraph ReAct agentic workflows featuring dynamic context filtering, tool-calling validation, and an answerability gate triggering automated human-agent handoffs.",
        "Enforced Organization & Agent-level RBAC isolation to eliminate IDOR vulnerabilities across multi-client knowledge bases and customer records.",
        "Sustained ~500 req/s peak traffic via PgBouncer/asyncpg pooling, Celery + Azure Service Bus workers, Redis config caching, and rolling-window anti-spam rate limiting.",
      ],
      vi: [
        "Thiết kế pipeline RAG với pgvector phân vùng bảng theo ngày và HNSW indexing, giảm độ trễ trung bình từ >10s xuống <2s (cải thiện >80%) hoàn toàn tự động.",
        "Xây dựng workflow LangGraph ReAct với lọc ngữ cảnh động, kiểm tra tool-calling và cổng answerability gate chuyển tiếp mượt mà sang nhân viên khi cần.",
        "Áp dụng phân quyền RBAC cấp Tổ chức & Agent nhằm ngăn chặn triệt để lỗ hổng IDOR giữa các kho tri thức khách hàng.",
        "Đáp ứng lưu lượng đỉnh ~500 req/s nhờ PgBouncer/asyncpg pooling, Celery + Azure Service Bus, Redis caching và rolling-window anti-spam rate limiting.",
      ],
    },
    constraints: {
      en: [
        "Strict multi-tenant RBAC boundary (Org + Agent scoping)",
        "Automated daily pgvector partition lifecycle & HNSW indexing",
        "Answerability gate fallback before human-agent escalation",
      ],
      vi: [
        "Cách ly dữ liệu đa tenant chặt chẽ theo Tổ chức & Agent",
        "Tự động tạo & bảo trì phân vùng pgvector hàng ngày cùng HNSW",
        "Đánh giá độ tin cậy câu trả lời trước khi chuyển nhân viên hỗ trợ",
      ],
    },
    metrics: [
      { label: { en: "Peak Throughput", vi: "Lưu lượng đỉnh" }, value: "~500 req/s" },
      { label: { en: "Query Speedup", vi: "Tối ưu truy vấn" }, value: ">10s → <2s" },
      { label: { en: "Daily Volume", vi: "Hội thoại/ngày" }, value: "10,000+" },
      { label: { en: "Enterprise Clients", vi: "Khách hàng DN" }, value: "10+ / 7+ Channels" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "pgvector",
      "PgBouncer",
      "asyncpg",
      "Redis",
      "Celery",
      "Azure Service Bus",
    ],
    links: [],
  },
  {
    id: "voicebot-callcenter",
    index: "02",
    category: "ai-voice",
    categoryLabel: { en: "Voice AI Telephony", vi: "Voice AI Tổng đài" },
    title: "Enterprise AI VoiceBot & Call Center",
    headlineMetric: "p95 < 2000ms · PCM 8kHz",
    role: { en: "Fullstack Developer", vi: "Fullstack Developer" },
    period: { en: "Jul 2023 — Present", vi: "07/2023 — Hiện tại" },
    organization: "ZiniSoft Limited Company (ZINI)",
    summary: {
      en: "Automated conversational Voice AI orchestrating thousands of inbound/outbound calls over Asterisk PBX & SIP trunking with full-duplex sub-2s latency.",
      vi: "Nền tảng Voice AI đàm thoại tự động điều phối hàng nghìn cuộc gọi vào/ra qua Asterisk PBX & SIP trunking với độ trễ song công dưới 2 giây.",
    },
    problem: {
      en: "Legacy telephony bots suffer from >3.5s pauses, TTS WebSocket cold-starts, inability to handle natural interruptions, and stuck outbound dialer lines.",
      vi: "Bot tổng đài truyền thống thường bị trễ >3.5s, khởi tạo TTS chậm, không xử lý được ngắt lời tự nhiên và dễ kẹt line quay số tự động.",
    },
    highlights: {
      en: [
        "Built a real-time duplex audio streaming engine interfacing with Asterisk via AudioSocket (TCP binary PCM 8kHz), achieving p95 < 2000ms end-to-end latency.",
        "Engineered Speech-to-Speech pipeline combining WebRTC VAD barge-in detection, multi-engine STT (Google Cloud / Whisper), and ElevenLabs WebSocket pooling to remove cold-starts.",
        "Implemented an asynchronous auto-dialer state machine handling Asterisk AMI events (Busy, No-Answer, Congestion) with instant seat release and retry policies.",
        "Developed a drag-and-drop Visual Flow Builder with ReactFlow for dynamic conversation trees, intent branching, and Elasticsearch/pgvector RAG retrieval.",
      ],
      vi: [
        "Xây dựng engine truyền âm thanh song công qua Asterisk AudioSocket (TCP binary PCM 8kHz), đạt độ trễ đầu cuối p95 < 2000ms.",
        "Kết hợp WebRTC VAD bắt ngắt lời tức thì, STT đa engine (Google Cloud / Whisper) và ElevenLabs WebSocket connection pooling loại bỏ cold-start.",
        "Triển khai máy trạng thái auto-dialer bất đồng bộ xử lý sự kiện Asterisk AMI (Busy, No-Answer, Congestion) tự động giải phóng line và gọi lại.",
        "Phát triển Visual Flow Builder kéo-thả bằng ReactFlow cho phép cấu hình cây hội thoại động và truy xuất RAG (Elasticsearch/pgvector).",
      ],
    },
    constraints: {
      en: [
        "TCP binary PCM 8kHz duplex streaming without jitter drift",
        "Instant playback cancellation on WebRTC VAD barge-in",
        "Deterministic Asterisk AMI seat release & retry state machine",
      ],
      vi: [
        "Truyền tải TCP binary PCM 8kHz song công ổn định không lệch nhịp",
        "Ngắt phát âm thanh tức thì khi WebRTC VAD nhận diện giọng người dùng",
        "Quản lý trạng thái Asterisk AMI nhất quán, tránh giữ line ảo",
      ],
    },
    metrics: [
      { label: { en: "E2E Latency", vi: "Độ trễ đầu cuối" }, value: "p95 < 2000ms" },
      { label: { en: "Audio Protocol", vi: "Giao thức Audio" }, value: "AudioSocket PCM 8kHz" },
      { label: { en: "TTS Cold-Start", vi: "Khởi tạo TTS" }, value: "Pooled WebSocket" },
      { label: { en: "Flow Authoring", vi: "Thiết kế luồng" }, value: "ReactFlow Builder" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Asterisk PBX",
      "AudioSocket",
      "WebRTC VAD",
      "OpenAI",
      "ElevenLabs",
      "Whisper",
      "ReactFlow",
      "Redis",
      "MongoDB",
      "Elasticsearch",
    ],
    links: [],
  },
  {
    id: "onlyspeak",
    index: "03",
    category: "products",
    categoryLabel: { en: "AI EdTech Product", vi: "Sản phẩm AI EdTech" },
    title: "OnlySpeak — English Pronunciation AI",
    headlineMetric: "onlyspeak.online",
    role: { en: "Full-stack Developer (Creator)", vi: "Full-stack Developer (Tác giả)" },
    period: { en: "Live in Production", vi: "Đang vận hành Live" },
    organization: "Personal Flagship Product",
    summary: {
      en: "End-to-end AI EdTech platform on Next.js 16 + React 19 and FastAPI async delivering phoneme-level pronunciation scoring, anti-cheat server evaluation, and Gemini coaching.",
      vi: "Nền tảng EdTech AI hoàn chỉnh trên Next.js 16 + React 19 và FastAPI async, chấm phát âm theo từng âm vị, chống gian lận phía server và huấn luyện với Gemini AI.",
    },
    problem: {
      en: "Browser speaking tools often leak voice recordings on disk, trust spoofable client scores, or lose practice progress when mobile connections drop.",
      vi: "Ứng dụng luyện nói trên web thường lưu file ghi âm gây rủi ro riêng tư, dễ bị giả mạo điểm từ client hoặc mất tiến trình khi rớt mạng.",
    },
    highlights: {
      en: [
        "Captured browser microphone to 16 kHz mono PCM WAV via Web Audio API and streamed to Azure Speech SDK for phoneme-level evaluation with zero-disk audio retention.",
        "Built server-side anti-cheat scoring engine (transcript_scoring) validating ASR alignment against server-owned scripts, paired with Gemini AI contextual coaching.",
        "Hardened auth & offline resilience: Google OAuth 2.0 with revocable HTTP-Only Cookie JWTs, custom token-bucket rate limiting, and an offline IndexedDB sync queue.",
        "Containerized with Docker Compose, automated PostgreSQL migrations via Alembic, and optimized for high Lighthouse scores.",
      ],
      vi: [
        "Thu âm trình duyệt sang 16 kHz mono PCM WAV qua Web Audio API, kết nối Azure Speech SDK chấm điểm từng âm vị với chính sách không lưu audio xuống đĩa.",
        "Xây dựng engine chống gian lận phía server (transcript_scoring) đối chiếu ASR với kịch bản gốc của server, kết hợp Gemini AI góp ý theo ngữ cảnh.",
        "Gia cố bảo mật & offline: Google OAuth 2.0 với JWT thu hồi qua HTTP-Only Cookie, token-bucket rate limiting và hàng đợi IndexedDB tự đồng bộ khi có mạng.",
        "Đóng gói Docker Compose, migration tự động với Alembic và tối ưu điểm Lighthouse cao.",
      ],
    },
    constraints: {
      en: [
        "Zero-disk audio retention for user voice privacy",
        "Server-authoritative transcript_scoring against client spoofing",
        "Offline-first IndexedDB practice queue with auto-sync",
      ],
      vi: [
        "Không lưu file âm thanh xuống ổ đĩa để bảo vệ quyền riêng tư",
        "Server nắm quyền xác thực transcript_scoring chống gian lận điểm",
        "Lưu tạm qua IndexedDB và tự động đồng bộ khi có mạng trở lại",
      ],
    },
    metrics: [
      { label: { en: "Audio Pipeline", vi: "Chuẩn âm thanh" }, value: "16kHz PCM WAV" },
      { label: { en: "Privacy Policy", vi: "Quyền riêng tư" }, value: "Zero-Disk Audio" },
      { label: { en: "Security", vi: "Bảo mật" }, value: "OAuth2 + Revocable JWT" },
      { label: { en: "Core Stack", vi: "Công nghệ" }, value: "Next.js 16 + FastAPI" },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "Python",
      "FastAPI",
      "Asyncpg",
      "PostgreSQL",
      "Alembic",
      "Web Audio API",
      "Azure Speech",
      "Gemini AI",
      "Docker",
    ],
    links: [{ label: "Live Website", url: "https://onlyspeak.online/" }],
  },
  {
    id: "nhcinema",
    index: "04",
    category: "products",
    categoryLabel: { en: "Cross-Platform Ecosystem", vi: "Hệ sinh thái Đa nền tảng" },
    title: "NHCinema — Cinema Booking Suite",
    headlineMetric: "Web · Admin · Mobile",
    role: { en: "Frontend & Mobile Developer", vi: "Frontend & Mobile Developer" },
    period: { en: "3-Repo Ecosystem", vi: "Hệ sinh thái 3 Repo" },
    organization: "Cross-Platform Architecture",
    summary: {
      en: "Synchronized cinema booking ecosystem encompassing a Customer Web Portal, Operations Admin Dashboard, and React Native (Expo) mobile app.",
      vi: "Hệ sinh thái đặt vé rạp chiếu phim đồng bộ gồm Cổng Web khách hàng, Dashboard quản trị vận hành và ứng dụng di động React Native (Expo).",
    },
    problem: {
      en: "Concurrent multi-device checkout risks double-booked seats, while parallel expired API calls create token-refresh race conditions.",
      vi: "Đặt ghế đồng thời trên web và mobile dễ dẫn tới trùng ghế, trong khi nhiều API hết hạn cùng lúc gây lỗi race condition khi làm mới token.",
    },
    highlights: {
      en: [
        "Engineered real-time seat reservation with Socket.IO broadcasting room-scoped seat lock events to eliminate race conditions and prevent concurrent double-booking.",
        "Optimized server state via TanStack Query caching paired with an Axios interceptor leveraging Promise caching to serialize concurrent token refresh requests.",
        "Maximized UI speed using uncontrolled inputs (React Hook Form + Yup), route-based lazy loading (React.lazy), and bundle audits with Rollup Visualizer.",
        "Built real-time revenue & occupancy charts (Ant Design Charts) and automated unit/integration tests using Vitest, React Testing Library, and MSW.",
      ],
      vi: [
        "Thiết kế giữ ghế thời gian thực bằng Socket.IO phát sự kiện khóa ghế theo phòng chiếu, loại bỏ xung đột đặt trùng ghế đồng thời.",
        "Tối ưu state server với TanStack Query cùng Axios interceptor dùng Promise caching xử lý đồng bộ race condition khi refresh token.",
        "Tối ưu tốc độ giao diện bằng uncontrolled inputs (React Hook Form + Yup), lazy loading theo route và kiểm tra bundle với Rollup Visualizer.",
        "Phát triển biểu đồ doanh thu & tỷ lệ ghế (Ant Design Charts) cùng bộ kiểm thử tự động Vitest, React Testing Library và MSW.",
      ],
    },
    constraints: {
      en: [
        "Room-scoped Socket.IO seat locks preventing double-booking",
        "Singleton Promise cache inside Axios token-refresh interceptor",
        "MSW-backed unit & integration test suite via Vitest",
      ],
      vi: [
        "Khóa ghế theo room Socket.IO ngăn chặn đặt trùng ghế",
        "Singleton Promise cache trong Axios interceptor tránh refresh token lặp",
        "Bộ test tự động Vitest + React Testing Library + MSW",
      ],
    },
    metrics: [
      { label: { en: "Clients", vi: "Nền tảng" }, value: "Web + Admin + Mobile" },
      { label: { en: "Concurrency", vi: "Đồng thời" }, value: "Socket.IO Seat Lock" },
      { label: { en: "Resilience", vi: "Độ bền API" }, value: "Promise Refresh Cache" },
      { label: { en: "Verification", vi: "Kiểm thử" }, value: "Vitest + RTL + MSW" },
    ],
    stack: [
      "TypeScript",
      "React 18",
      "React Native (Expo)",
      "NativeWind",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Socket.IO",
      "Ant Design Charts",
      "Vitest",
      "MSW",
    ],
    links: [
      { label: "User Web", url: "https://github.com/nguyen-gb/NHCinema" },
      { label: "Admin Portal", url: "https://github.com/nguyen-gb/Admin-NHCinema" },
      { label: "Mobile App", url: "https://github.com/nguyen-gb/cinema" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "zinisoft",
    company: "ZiniSoft Limited Company (ZINI)",
    role: { en: "Fullstack Developer", vi: "Fullstack Developer" },
    period: { en: "July 2023 — Present", vi: "Tháng 7/2023 — Hiện tại" },
    location: { en: "Ho Chi Minh City", vi: "TP. Hồ Chí Minh" },
    summary: {
      en: "Architecting and scaling production multi-tenant GenAI chatbot infrastructure and sub-2s real-time Voice AI telephony pipelines.",
      vi: "Kiến trúc và vận hành hạ tầng GenAI chatbot đa tenant lưu lượng cao cùng hệ thống Voice AI tổng đài độ trễ dưới 2 giây.",
    },
    tracks: [
      {
        name: "AI Omnichannel Chatbot Platform",
        stack: ["Python (FastAPI)", "LangGraph", "pgvector", "Redis", "Celery", "Azure Service Bus"],
        bullets: {
          en: [
            "Scaled multi-tenant GenAI platform serving 10+ enterprise clients and 10,000+ daily conversations across 7+ messaging channels at ~500 req/s peak.",
            "Cut pgvector RAG query latency from >10s to <2s (80%+ improvement) via daily table partitioning and HNSW indexing.",
            "Implemented LangGraph ReAct workflows with answerability gates and Org/Agent-level RBAC preventing IDOR vulnerabilities.",
          ],
          vi: [
            "Vận hành nền tảng GenAI đa tenant cho 10+ doanh nghiệp, 10.000+ hội thoại/ngày trên 7+ kênh đạt lưu lượng đỉnh ~500 req/s.",
            "Giảm độ trễ truy vấn RAG pgvector từ >10s xuống <2s (>80%) nhờ phân vùng bảng hàng ngày và HNSW index.",
            "Xây dựng LangGraph ReAct với answerability gate và phân quyền RBAC cấp Tổ chức/Agent chống lỗ hổng IDOR.",
          ],
        },
      },
      {
        name: "Enterprise AI VoiceBot & Automated Call Center",
        stack: ["FastAPI", "Asterisk PBX", "AudioSocket", "WebRTC VAD", "OpenAI", "ElevenLabs", "ReactFlow"],
        bullets: {
          en: [
            "Engineered real-time duplex TCP binary PCM 8kHz streaming via Asterisk AudioSocket achieving p95 < 2000ms latency.",
            "Combined WebRTC VAD barge-in detection, multi-engine STT, ElevenLabs WebSocket pooling, and async Asterisk AMI auto-dialer state machine.",
            "Developed drag-and-drop Visual Flow Builder in ReactFlow with Elasticsearch/pgvector RAG retrieval.",
          ],
          vi: [
            "Xây dựng streaming âm thanh song công TCP PCM 8kHz qua Asterisk AudioSocket đạt độ trễ p95 < 2000ms.",
            "Kết hợp WebRTC VAD bắt ngắt lời, STT đa engine, ElevenLabs WebSocket pool và máy trạng thái auto-dialer Asterisk AMI.",
            "Phát triển Visual Flow Builder kéo-thả bằng ReactFlow kết nối RAG đa nguồn (Elasticsearch/pgvector).",
          ],
        },
      },
    ],
  },
];

export const EDUCATION = {
  school: {
    en: "HCMC University of Technology and Education",
    vi: "Đại học Sư phạm Kỹ thuật TP. Hồ Chí Minh (HCMUTE)",
  },
  period: "2020 — 2024",
  major: {
    en: "Major: Software Technology",
    vi: "Chuyên ngành: Công nghệ Phần mềm",
  },
  gpa: "3.30 / 4.00",
  languages: {
    en: "English: Reading & writing proficiency (technical documentation, international collaboration) · Vietnamese: Native",
    vi: "Tiếng Anh: Đọc hiểu & viết tài liệu kỹ thuật, giao tiếp quốc tế · Tiếng Việt: Bản ngữ",
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-speech",
    title: { en: "AI & Speech Engineering", vi: "AI & Xử lý Giọng nói" },
    skills: [
      "LangGraph (ReAct)",
      "OpenAI",
      "Gemini AI",
      "pgvector (HNSW)",
      "Azure Speech SDK",
      "ElevenLabs WS",
      "WebRTC VAD",
      "Whisper STT",
      "Asterisk AudioSocket",
      "Web Audio API",
    ],
  },
  {
    id: "backend",
    title: { en: "Backend & Distributed", vi: "Backend & Hệ thống" },
    skills: [
      "Python",
      "FastAPI",
      "NestJS",
      "AsyncIO",
      "WebSocket",
      "Socket.IO",
      "Celery",
      "Azure Service Bus",
      "Asterisk PBX / AMI",
      "RESTful APIs",
    ],
  },
  {
    id: "frontend",
    title: { en: "Frontend & Mobile", vi: "Frontend & Di động" },
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React 19",
      "Next.js 16",
      "React Native (Expo)",
      "ReactFlow",
      "TanStack Query",
      "Redux Toolkit",
      "Tailwind CSS",
      "Ant Design",
    ],
  },
  {
    id: "databases",
    title: { en: "Databases & Caching", vi: "Cơ sở dữ liệu & Cache" },
    skills: [
      "PostgreSQL",
      "PgBouncer",
      "Asyncpg",
      "SQLAlchemy",
      "Alembic",
      "Redis",
      "MongoDB",
      "Elasticsearch",
      "IndexedDB",
    ],
  },
  {
    id: "devops",
    title: { en: "DevOps & Testing", vi: "DevOps & Kiểm thử" },
    skills: [
      "Docker",
      "Docker Compose",
      "Linux",
      "Nginx",
      "Vitest",
      "React Testing Library",
      "MSW",
      "Git",
      "Vercel",
      "Render",
      "Neon",
    ],
  },
];
