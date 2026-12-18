"use client";

import dynamic from "next/dynamic";

const GalleryPortfolio = dynamic(
  () => import("@/components/gallery/GalleryPortfolio").then((m) => m.GalleryPortfolio),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[100dvh] w-screen flex-col items-center justify-center bg-[#0c0c0f] text-[#f3f2ec]">
        <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#a6a49c]">
          Tran Van Nguyen · 3D Exhibition
        </div>
        <div className="mt-3 font-serif text-xl italic text-[#f3f2ec]">
          Entering Gallery...
        </div>
      </div>
    ),
  }
);

export default function HomePage() {
  return <GalleryPortfolio />;
}
