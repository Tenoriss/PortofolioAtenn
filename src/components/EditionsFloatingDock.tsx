"use client";

import React, { useEffect, useState } from "react";
import { NAV_CHAPTERS } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import { ChevronUp, Compass, Layers, X } from "lucide-react";

export function EditionsFloatingDock() {
  const { scrollTo } = useSmoothScroll();
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateState = () => {
      const scrollY = window.scrollY;
      setVisible(scrollY > 280);

      const viewportMid = window.innerHeight * 0.45;
      let foundIdx = 0;
      NAV_CHAPTERS.forEach((chapter, idx) => {
        const el = document.getElementById(chapter.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMid) {
            foundIdx = idx;
          }
        }
      });
      setActiveIndex(foundIdx);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateState);
        ticking = true;
      }
    };

    const initRaf = window.requestAnimationFrame(updateState);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initRaf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const currentChapter = NAV_CHAPTERS[activeIndex] ?? NAV_CHAPTERS[0];
  const nextChapter =
    NAV_CHAPTERS[(activeIndex + 1) % NAV_CHAPTERS.length] ?? NAV_CHAPTERS[0];

  const handleJump = (id: string) => {
    setMenuOpen(false);
    scrollTo(`#${id}`, id === "hero" ? 0 : -24);
  };

  return (
    <div
      aria-label="Editions chapter navigator"
      className={`fixed bottom-3.5 sm:bottom-5 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-40 flex flex-col items-center safe-bottom-dock transition-all duration-300 pointer-events-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
    >
      {/* Expandable Editions Table-of-Contents Tray */}
      {menuOpen && (
        <div className="pointer-events-auto editions-view-swap mb-2.5 w-full max-w-[300px] sm:w-80 mx-auto clay-panel p-3.5 space-y-2 shadow-xl">
          <div className="flex items-center justify-between px-2 pb-1.5 border-b border-line">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal-secondary font-bold">
              {lang === "id" ? "DAFTAR BAB EDISI" : "EDITION CHAPTERS"}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="w-6 h-6 rounded-full clay-well flex items-center justify-center text-teal-primary"
              aria-label="Close chapters menu"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-1">
            {NAV_CHAPTERS.map((chap, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => handleJump(chap.id)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-semibold transition-all ${
                    isActive
                      ? "clay-mint text-teal-primary font-bold"
                      : "hover:bg-canvas text-muted hover:text-teal-primary"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-teal-secondary font-bold">
                      {chap.number}
                    </span>
                    <span>{t(chap.label)}</span>
                  </span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Bottom Tactile Clay Pill */}
      <div className="pointer-events-auto max-w-full bg-surface clay-pill border border-line px-2 sm:px-2.5 py-1.5 flex items-center justify-between sm:justify-center gap-1.5 sm:gap-2 shadow-lg">
        {/* Toggleable Chapter Selector Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full clay-well hover:bg-mint-soft/50 transition-colors"
          title={lang === "id" ? "Buka daftar 7 bab" : "Open all 7 chapters"}
        >
          {menuOpen ? (
            <Layers className="w-3.5 h-3.5 text-teal-primary shrink-0" />
          ) : (
            <Compass className="w-3.5 h-3.5 text-teal-secondary shrink-0" />
          )}
          <span className="font-mono text-[11px] font-bold text-teal-secondary">
            {currentChapter.number}/07
          </span>
          <span className="text-xs font-bold text-teal-primary whitespace-nowrap">
            {t(currentChapter.label)}
          </span>
        </button>

        {/* Mini Chapter Dots */}
        <div className="hidden sm:flex items-center gap-1 px-2 border-x border-line">
          {NAV_CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={chap.id}
                type="button"
                title={`${chap.number} · ${t(chap.label)}`}
                onClick={() => handleJump(chap.id)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-5 bg-teal-primary"
                    : "w-2 bg-teal-secondary/30 hover:bg-teal-secondary/60"
                }`}
              />
            );
          })}
        </div>

        {/* Next Chapter / Back to Top Action */}
        {activeIndex < NAV_CHAPTERS.length - 1 ? (
          <button
            type="button"
            onClick={() => handleJump(nextChapter.id)}
            className="px-3 py-1 rounded-full clay-mint text-[11px] font-bold text-teal-primary whitespace-nowrap hover:brightness-95 transition-all"
          >
            {lang === "id" ? "Lanjut:" : "Next:"} {t(nextChapter.label)} →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleJump("hero")}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full clay-btn-teal text-[11px] font-bold text-white whitespace-nowrap"
          >
            <span>{lang === "id" ? "Ke Atas" : "Top"}</span>
            <ChevronUp className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
}
