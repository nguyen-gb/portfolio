export type Locale = "en" | "vi";

export const CHAPTERS = [
  { id: "intro", scene: "bay", shortLabel: { en: "About", vi: "Giới thiệu" },
    title: { en: "Tran Van Nguyen", vi: "Trần Văn Nguyên" } },
  { id: "enterprise-ai", scene: "falls", shortLabel: { en: "AI Systems", vi: "Hệ thống AI" },
    title: { en: "Chatbot & VoiceBot", vi: "Chatbot & VoiceBot" } },
  { id: "products", scene: "autumn", shortLabel: { en: "Projects", vi: "Dự án" },
    title: { en: "OnlySpeak & NHCinema", vi: "OnlySpeak & NHCinema" } },
  { id: "experience", scene: "dusk", shortLabel: { en: "Experience", vi: "Kinh nghiệm" },
    title: { en: "Work & Education", vi: "Công việc & Học vấn" } },
  { id: "contact", scene: "moon", shortLabel: { en: "Contact", vi: "Liên hệ" },
    title: { en: "Get in Touch", vi: "Liên hệ" } },
] as const;

export type ChapterId = typeof CHAPTERS[number]["id"];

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
  label: Record<Locale, string>;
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
  affiliation: Record<Locale, string>;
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
    en: "Full Stack Software Engineer",
    vi: "Kỹ sư phần mềm Full Stack",
  },
  specialty: "Python / React / AI Systems",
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
          en: "RAG (>10s → <2s) · Voice p95",
          vi: "RAG (>10s → <2s) · Voice p95",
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
    affiliation: { en: "ZiniSoft", vi: "ZiniSoft" },
    summary: {
      en: "I reduced average RAG query time from over 10 seconds to under 2 on a chatbot platform handling more than 10,000 conversations a day across at least seven channels.",
      vi: "Mình giảm thời gian xử lý trung bình mỗi truy vấn RAG từ hơn 10 giây xuống dưới 2 giây trên nền tảng chatbot xử lý hơn 10.000 hội thoại mỗi ngày qua ít nhất 7 kênh.",
    },
    problem: {
      en: "The challenge was to reduce latency across the RAG pipeline while keeping each customer’s data separate and preventing the chatbot from answering without enough information.",
      vi: "Thách thức là giảm độ trễ của toàn bộ quy trình RAG, đồng thời cách ly dữ liệu giữa các khách hàng và hạn chế việc chatbot trả lời khi thiếu thông tin.",
    },
    highlights: {
      en: [
        "Rebuilt the system’s codebase and optimized multiple stages of RAG query processing, reducing average latency by over 80%. At the database layer, I automated daily table partitioning and HNSW index creation with pgvector.",
        "Built a ReAct agent in LangGraph that filters context, validates tool calls, and checks whether it has enough information to answer. If it doesn’t, it automatically transfers the conversation to a support representative.",
        "Implemented role-based access control (RBAC) scoped to each organization and AI agent to prevent unauthorized access to other customers’ knowledge bases and records.",
        "Sustained ~500 req/s peak traffic via PgBouncer/asyncpg pooling, Celery + Azure Service Bus workers, Redis config caching, and rolling-window anti-spam rate limiting.",
      ],
      vi: [
        "Mình xây dựng lại mã nguồn hệ thống và tối ưu nhiều bước xử lý truy vấn RAG, giúp giảm hơn 80% độ trễ trung bình. Riêng ở tầng cơ sở dữ liệu, mình tự động hóa việc phân vùng bảng theo ngày và tạo chỉ mục HNSW với pgvector.",
        "Xây dựng AI Agent theo kiến trúc ReAct với LangGraph. Agent lọc ngữ cảnh, kiểm tra các lệnh gọi công cụ và tự động chuyển cuộc hội thoại cho nhân viên hỗ trợ nếu chưa đủ thông tin để trả lời.",
        "Triển khai phân quyền theo vai trò (RBAC) trong phạm vi từng tổ chức và từng AI Agent để ngăn truy cập trái phép vào kho tri thức và hồ sơ của khách hàng khác.",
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
      { label: { en: "Average RAG query time", vi: "Thời gian truy vấn RAG trung bình" }, value: ">10s → <2s" },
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
    affiliation: { en: "ZiniSoft", vi: "ZiniSoft" },
    summary: {
      en: "I built a voice agent that stops speaking when a caller interrupts. It handles inbound and outbound calls through Asterisk and responds in under two seconds at the 95th percentile.",
      vi: "Mình xây dựng trợ lý giọng nói biết dừng khi người gọi ngắt lời. Hệ thống xử lý cuộc gọi hai chiều qua Asterisk và phản hồi dưới 2 giây trong 95% trường hợp.",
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
        "Integrated Elasticsearch and pgvector into the VoiceBot’s RAG pipeline to retrieve information during calls.",
      ],
      vi: [
        "Xây dựng engine truyền âm thanh song công qua Asterisk AudioSocket (TCP binary PCM 8kHz), đạt độ trễ đầu cuối p95 < 2000ms.",
        "Kết hợp WebRTC VAD bắt ngắt lời tức thì, STT đa engine (Google Cloud / Whisper) và ElevenLabs WebSocket connection pooling loại bỏ cold-start.",
        "Triển khai máy trạng thái auto-dialer bất đồng bộ xử lý sự kiện Asterisk AMI (Busy, No-Answer, Congestion) tự động giải phóng line và gọi lại.",
        "Tích hợp Elasticsearch và pgvector vào hệ thống RAG để VoiceBot truy xuất thông tin trong cuộc gọi.",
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
      { label: { en: "RAG retrieval", vi: "Truy xuất dữ liệu" }, value: "Elasticsearch · pgvector" },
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
      "pgvector",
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
    role: { en: "Full-stack Developer", vi: "Full-stack Developer" },
    period: { en: "Live in Production", vi: "Đang vận hành Live" },
    affiliation: { en: "Personal project", vi: "Dự án cá nhân" },
    summary: {
      en: "OnlySpeak helps English learners practice pronunciation. After reading a sentence aloud, they can see which sounds to practice and get feedback tailored to that sentence.",
      vi: "OnlySpeak giúp người học luyện phát âm tiếng Anh. Sau khi đọc một câu mẫu, người học biết mình cần luyện thêm những âm nào và nhận góp ý cụ thể cho câu vừa đọc.",
    },
    problem: {
      en: "The challenge was to give learners useful feedback on individual sounds without saving recordings to disk, while preserving their progress if the connection drops.",
      vi: "Thách thức là đưa ra phản hồi chi tiết về từng âm vị mà không lưu bản ghi xuống ổ đĩa, đồng thời giữ lại tiến trình luyện tập khi người học mất kết nối.",
    },
    highlights: {
      en: [
        "Captured 16 kHz mono PCM WAV audio with the Web Audio API and streamed it to Azure Speech SDK for phoneme-level feedback without saving recordings to disk.",
        "Compared speech recognition transcripts with the practice sentence on the server and used Gemini AI to suggest what learners could improve on their next attempt.",
        "Hardened auth & offline resilience: Google OAuth 2.0 with revocable HTTP-Only Cookie JWTs, custom token-bucket rate limiting, and an offline IndexedDB sync queue.",
        "Containerized with Docker Compose, automated PostgreSQL migrations via Alembic, and optimized for high Lighthouse scores.",
      ],
      vi: [
        "Thu âm trên trình duyệt bằng Web Audio API ở định dạng PCM WAV 16 kHz đơn kênh và dùng Azure Speech SDK để phân tích từng âm vị mà không lưu bản ghi xuống ổ đĩa.",
        "Đối chiếu kết quả nhận dạng giọng nói với câu mẫu trên máy chủ và dùng Gemini AI để gợi ý cách cải thiện phát âm cho lần đọc tiếp theo.",
        "Gia cố bảo mật & offline: Google OAuth 2.0 với JWT thu hồi qua HTTP-Only Cookie, token-bucket rate limiting và hàng đợi IndexedDB tự đồng bộ khi có mạng.",
        "Đóng gói Docker Compose, migration tự động với Alembic và tối ưu điểm Lighthouse cao.",
      ],
    },
    constraints: {
      en: [
        "Zero-disk audio retention for user voice privacy",
        "Sentence-specific feedback based on the learner’s speech transcript",
        "Offline-first IndexedDB practice queue with auto-sync",
      ],
      vi: [
        "Không lưu file âm thanh xuống ổ đĩa để bảo vệ quyền riêng tư",
        "Góp ý theo từng câu dựa trên kết quả nhận dạng giọng nói",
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
    links: [{ label: { en: "Visit website", vi: "Truy cập website" }, url: IDENTITY.onlyspeak }],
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
    affiliation: { en: "University project", vi: "Đồ án đại học" },
    summary: {
      en: "When a customer reserves a seat, the website and mobile app update together. I used Socket.IO to prevent double bookings and built a dashboard for staff to track sales.",
      vi: "Khi khách giữ ghế, sơ đồ chỗ ngồi trên web và điện thoại cùng cập nhật. Mình dùng Socket.IO để tránh đặt trùng và xây dựng trang quản trị để nhân viên theo dõi doanh thu.",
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
      { label: { en: "Web", vi: "Web" }, url: "https://github.com/nguyen-gb/NHCinema" },
      { label: { en: "Admin", vi: "Quản trị" }, url: "https://github.com/nguyen-gb/Admin-NHCinema" },
      { label: { en: "Mobile", vi: "Di động" }, url: "https://github.com/nguyen-gb/cinema" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "zinisoft",
    company: "ZiniSoft Limited Company (ZINI)",
    role: { en: "Full Stack Developer", vi: "Full Stack Developer" },
    period: { en: "July 2023 — Present", vi: "Tháng 7/2023 — Hiện tại" },
    location: { en: "Ho Chi Minh City", vi: "TP. Hồ Chí Minh" },
    summary: {
      en: "At ZiniSoft, I work on two products for customer support teams. Chatbot handles messages across channels, and VoiceBot handles calls. I work on data access controls and performance during peak hours.",
      vi: "Mình tham gia phát triển hai sản phẩm chăm sóc khách hàng tại ZiniSoft gồm Chatbot đa kênh và VoiceBot tổng đài. Mình phụ trách phân quyền truy cập dữ liệu và tối ưu hiệu năng vào giờ cao điểm.",
    },
    tracks: [
      {
        name: "AI Omnichannel Chatbot Platform",
        stack: ["Python (FastAPI)", "LangGraph", "pgvector", "Redis", "Celery", "Azure Service Bus"],
        bullets: {
          en: [
            "Scaled a platform serving 10+ enterprise clients and 10,000+ daily conversations across 7+ channels, with peak traffic of about 500 requests per second.",
            "Rebuilt the codebase and optimized multiple stages of RAG query processing, cutting average query time by over 80% from more than 10 seconds to under 2 seconds.",
            "Built a ReAct agent with LangGraph that transfers conversations to support staff when it lacks enough information to answer.",
            "Implemented role-based access control (RBAC) at the organization and agent levels to isolate customer data across tenants.",
          ],
          vi: [
            "Vận hành nền tảng cho hơn 10 doanh nghiệp, xử lý hơn 10.000 hội thoại mỗi ngày qua ít nhất 7 kênh, với lưu lượng đỉnh khoảng 500 yêu cầu mỗi giây.",
            "Giảm hơn 80% thời gian truy vấn RAG trung bình, từ hơn 10 giây xuống dưới 2 giây, bằng cách xây dựng lại mã nguồn hệ thống và tối ưu nhiều bước xử lý.",
            "Xây dựng AI Agent theo kiến trúc ReAct với LangGraph để tự động chuyển hội thoại cho nhân viên hỗ trợ khi thiếu thông tin trả lời.",
            "Triển khai phân quyền theo vai trò (RBAC) ở cấp tổ chức và AI Agent để tách biệt dữ liệu giữa các khách hàng dùng chung nền tảng.",
          ],
        },
      },
      {
        name: "Enterprise AI VoiceBot & Automated Call Center",
        stack: ["FastAPI", "Asterisk PBX", "AudioSocket", "WebRTC VAD", "OpenAI", "ElevenLabs", "Elasticsearch", "pgvector"],
        bullets: {
          en: [
            "Built two-way audio streaming over Asterisk AudioSocket using 8 kHz PCM. End-to-end response latency stayed under 2 seconds at the 95th percentile (p95).",
            "Used WebRTC VAD to stop playback when callers interrupted and reused ElevenLabs WebSocket connections to reduce speech synthesis startup time.",
            "Handled busy and unanswered calls through Asterisk AMI, releasing phone lines and scheduling retries automatically.",
            "Integrated Elasticsearch and pgvector so VoiceBot could retrieve information during calls.",
          ],
          vi: [
            "Xây dựng luồng âm thanh hai chiều qua Asterisk AudioSocket với định dạng PCM 8 kHz, đạt độ trễ phản hồi đầu cuối dưới 2 giây ở phân vị thứ 95 (p95).",
            "Dùng WebRTC VAD để dừng phát khi người gọi ngắt lời và tái sử dụng kết nối WebSocket của ElevenLabs để giảm thời gian khởi tạo giọng nói.",
            "Xử lý sự kiện từ Asterisk AMI để tự động giải phóng đường dây và lên lịch gọi lại khi máy bận hoặc không có người nghe.",
            "Tích hợp Elasticsearch và pgvector để VoiceBot tra cứu thông tin trong cuộc gọi.",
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
    en: "English: Reading comprehension of technical documentation · Vietnamese: Native",
    vi: "Tiếng Anh: Đọc hiểu tài liệu kỹ thuật · Tiếng Việt: Bản ngữ",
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
