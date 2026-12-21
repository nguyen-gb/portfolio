"use client";

import { useApp } from "./Providers";

export function LanguageToggle() {
  const { locale, toggleLocale } = useApp();
  const toVietnamese = locale === "en";
  const label = toVietnamese ? "Chuyển sang tiếng Việt" : "Switch to English";

  return (
    <button className="language" type="button" onClick={toggleLocale}
      lang={toVietnamese ? "vi" : "en"} aria-label={label} title={label}>
      <span key={locale}>{toVietnamese ? "VN" : "EN"}</span>
    </button>
  );
}
