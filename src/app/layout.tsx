import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tran Van Nguyen — Fullstack & AI Systems Engineer",
  description:
    "Tran Van Nguyen — Fullstack Software Engineer specializing in real-time Voice AI telephony, high-throughput multi-tenant GenAI (~500 req/s), enterprise pgvector RAG, Python FastAPI, and React / Next.js.",
  keywords: [
    "Tran Van Nguyen",
    "Fullstack Software Engineer",
    "AI Systems Engineer",
    "Python",
    "FastAPI",
    "LangGraph",
    "pgvector",
    "Voice AI",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Tran Van Nguyen" }],
  openGraph: {
    title: "Tran Van Nguyen — Fullstack & AI Systems Engineer",
    description:
      "Building real-time AI systems & resilient web architecture in Ho Chi Minh City.",
    type: "website",
    locale: "en_US",
  },
};

const themeBootScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.remove('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
