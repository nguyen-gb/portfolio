"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { Locale } from "@/data/portfolio";

export type Theme = "light" | "dark";

interface AppContextValue {
  theme: Theme;
  setTheme: (next: Theme) => void;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  cursorLabel: string | null;
  setCursorLabel: (label: string | null) => void;
  showToast: (message: string) => void;
  copyToClipboard: (text: string, label?: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [locale, setLocaleState] = useState<Locale>("en");
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      } else {
        setThemeState("light");
        document.documentElement.classList.remove("dark");
      }
      const savedLocale = localStorage.getItem("locale");
      if (savedLocale === "en" || savedLocale === "vi") {
        setLocaleState(savedLocale);
        document.documentElement.lang = savedLocale;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const setLocale = useCallback((loc: Locale) => {
    setLocaleState(loc);
    document.documentElement.lang = loc;
    try {
      localStorage.setItem("locale", loc);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "vi" : "en");
  }, [locale, setLocale]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const copyToClipboard = useCallback(
    (text: string, label?: string) => {
      const msg = label ? `${label} copied` : `Copied: ${text}`;
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(msg))
          .catch(() => showToast(msg));
      } else {
        showToast(msg);
      }
    },
    [showToast]
  );

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        locale,
        setLocale,
        toggleLocale,
        cursorLabel,
        setCursorLabel,
        showToast,
        copyToClipboard,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--ink)] px-4 py-2 font-mono text-xs text-[var(--bg)] shadow-lg"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{toast}</span>
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside Providers");
  return ctx;
}
