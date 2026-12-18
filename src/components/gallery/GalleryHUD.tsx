"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Moon,
  PanelRightClose,
  PanelRightOpen,
  Sun,
  ZoomOut,
} from "lucide-react";
import { type ExhibitId } from "@/data/portfolio";
import { useApp } from "@/components/Providers";
import { ExhibitReader } from "./ExhibitReader";
import { FlagUKIcon, FlagVNIcon } from "./FlagIcons";

interface GalleryHUDProps {
  activeExhibitId: ExhibitId;
  viewMode: "third" | "first";
  readerOpen: boolean;
  onChangeViewMode: (mode: "third" | "first") => void;
  onSelectExhibit: (id: ExhibitId, enterFirstPerson?: boolean) => void;
  onToggleReader: () => void;
}

export function GalleryHUD({
  activeExhibitId,
  viewMode,
  readerOpen,
  onChangeViewMode,
  onSelectExhibit,
  onToggleReader,
}: GalleryHUDProps) {
  const { theme, setTheme, locale, setLocale } = useApp();
  const isDark = theme === "dark";

  const pillSurface = isDark
    ? "border-white/15 bg-[#171920]/88 text-[#f5f3ee]"
    : "border-black/15 bg-[#faf8f4]/94 text-[#0d0d0d]";

  const mutedText = isDark ? "text-[#b9b6ae]" : "text-[#383631]";

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between">
      {/* Ultra-minimal Top-Right Floating Control Pill Only */}
      <header className="flex items-center justify-end px-4 pt-4 sm:px-6">
        <div
          className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1 shadow-lg backdrop-blur-md transition-colors duration-500 ${pillSurface}`}
        >
          {viewMode === "first" && (
            <>
              <button
                type="button"
                onClick={() => onChangeViewMode("third")}
                aria-label={locale === "en" ? "Step back to room view" : "Lùi lại toàn cảnh"}
                title={locale === "en" ? "Step back (ESC)" : "Lùi lại (ESC)"}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isDark ? "hover:bg-white/10" : "hover:bg-black/5"
                }`}
              >
                <ZoomOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {locale === "en" ? "Back" : "Lùi"}
                </span>
              </button>

              <button
                type="button"
                onClick={onToggleReader}
                aria-label={readerOpen ? "Hide details panel" : "Show details panel"}
                title={readerOpen ? "Hide details" : "Show details"}
                className={`inline-flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[11px] transition-colors ${
                  isDark ? "hover:bg-white/10" : "hover:bg-black/5"
                }`}
              >
                {readerOpen ? (
                  <PanelRightClose className="h-3.5 w-3.5" />
                ) : (
                  <PanelRightOpen className="h-3.5 w-3.5 text-[#c84b31]" />
                )}
              </button>

              <span className={`mx-0.5 h-3.5 w-px ${isDark ? "bg-white/15" : "bg-black/12"}`} />
            </>
          )}

          {/* Theme Icon Switcher: Sun = Light, Moon = Dark */}
          <div role="group" aria-label="Theme switcher" className="inline-flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => setTheme("light")}
              aria-label="Light mode"
              title="Daylight mode"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                theme === "light"
                  ? "bg-amber-500/20 text-amber-600 ring-1 ring-amber-500/40"
                  : `${mutedText} hover:text-amber-400`
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              aria-label="Dark mode"
              title="Evening mode"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                theme === "dark"
                  ? "bg-sky-400/20 text-sky-300 ring-1 ring-sky-400/40"
                  : `${mutedText} hover:text-[#111111]`
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className={`mx-0.5 h-3.5 w-px ${isDark ? "bg-white/15" : "bg-black/12"}`} />

          {/* Language Flag Icon Switcher: UK Flag = English, Vietnam Flag = Vietnamese */}
          <div role="group" aria-label="Language switcher" className="inline-flex items-center gap-1 px-0.5">
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-label="Switch to English"
              title="English"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                locale === "en"
                  ? isDark
                    ? "scale-105 bg-white/15 ring-2 ring-[#f5f3ee]"
                    : "scale-105 bg-black/8 ring-2 ring-[#111111]"
                  : "opacity-50 hover:opacity-100"
              }`}
            >
              <FlagUKIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setLocale("vi")}
              aria-label="Chuyển sang Tiếng Việt"
              title="Tiếng Việt"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                locale === "vi"
                  ? isDark
                    ? "scale-105 bg-white/15 ring-2 ring-[#f5f3ee]"
                    : "scale-105 bg-black/8 ring-2 ring-[#111111]"
                  : "opacity-50 hover:opacity-100"
              }`}
            >
              <FlagVNIcon className="h-4 w-4" />
            </button>
          </div>

          <span className={`mx-0.5 h-3.5 w-px ${isDark ? "bg-white/15" : "bg-black/12"}`} />

          <Link
            href="/resume"
            className={`inline-flex items-center gap-0.5 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              isDark ? "hover:bg-white/10" : "hover:bg-black/5"
            }`}
          >
            <span>CV</span>
            <ArrowUpRight className="h-3 w-3 text-[#c84b31]" />
          </Link>
        </div>
      </header>

      {/* Center/Right Concise Exhibit Reader (Only in 1st-Person POV) */}
      <ExhibitReader
        open={viewMode === "first" && readerOpen}
        activeExhibitId={activeExhibitId}
        onSelectExhibit={(id) => onSelectExhibit(id, true)}
        onClose={onToggleReader}
      />
    </div>
  );
}
