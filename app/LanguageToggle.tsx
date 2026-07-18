"use client";

import { useEffect, useState } from "react";

type Language = "en" | "zh";

export function LanguageToggle() {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("rbt-language") === "zh" ? "zh" : "en";
    document.documentElement.dataset.language = saved;
    document.documentElement.lang = saved === "zh" ? "zh-CN" : "en";
    const frame = window.requestAnimationFrame(() => setLanguage(saved));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const selectLanguage = (next: Language) => {
    setLanguage(next);
    document.documentElement.dataset.language = next;
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    window.localStorage.setItem("rbt-language", next);
  };

  return (
    <div className="language-toggle" aria-label="Language selection">
      <button type="button" className={language === "en" ? "active" : ""} aria-pressed={language === "en"} onClick={() => selectLanguage("en")}>EN</button>
      <button type="button" className={language === "zh" ? "active" : ""} aria-pressed={language === "zh"} onClick={() => selectLanguage("zh")}>中文</button>
    </div>
  );
}
