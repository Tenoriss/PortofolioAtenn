"use client";

import React, { useEffect, useState } from "react";
import { NAV_CHAPTERS, PROFILE_DATA } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import { Compass, FolderKanban, Globe, Menu, Send, X } from "lucide-react";

interface NavbarProps {
  onOpenIndexDrawer?: () => void;
}

export function Navbar({ onOpenIndexDrawer }: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const { lang, setLang, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrollRatio, setScrollRatio] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / docHeight))
          : 0;
      setScrollRatio(ratio);

      const triggerLine = window.innerHeight * 0.38;
      let current: string = NAV_CHAPTERS[0].id;

      for (const item of NAV_CHAPTERS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerLine) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    };

    // Delay initial check by one frame so ScrollTrigger pin-spacer is mounted first
    const initRaf = window.requestAnimationFrame(updateOnScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.cancelAnimationFrame(initRaf);
      window.removeEventListener("scroll", handleScroll, { passive: true } as EventListenerOptions);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    if (id === "hero") {
      scrollTo(0, 0);
      return;
    }
    scrollTo(`#${id}`, -28);
  };

  const activeChapter =
    NAV_CHAPTERS.find((c) => c.id === activeId) ?? NAV_CHAPTERS[0];

  return (
    <>
      {/* Top Claymorphism Editions Dock */}
      <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 pt-2.5 sm:pt-3.5 pb-2 flex items-center justify-between gap-1.5 sm:gap-2.5">
          {/* Brand Clay Pill */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="pointer-events-auto group flex items-center gap-2.5 bg-surface clay-pill border border-line pl-2 pr-4 py-1.5"
            aria-label="Scroll to top — Aten Portfolio"
          >
            <span className="w-7 h-7 rounded-full clay-well border border-teal-primary/20 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={PROFILE_DATA.avatarUrl}
                alt="Foto profil Aten"
                className="w-full h-full object-cover object-top"
              />
            </span>
            <span className="font-bold text-sm tracking-tight text-teal-primary">
              Aten
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full clay-lime text-teal-primary">
              {lang === "id" ? "Portofolio" : "Portfolio"}
            </span>
          </button>

          {/* Desktop Chapter Dock (Shopify Editions Winter '26 Inspired) */}
          <nav
            aria-label="Storybook chapters"
            className="hidden lg:flex pointer-events-auto items-center gap-1 bg-surface clay-pill border border-line p-1.5"
          >
            {NAV_CHAPTERS.map((chapter) => {
              const isActive = activeId === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleNavClick(chapter.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "clay-btn-teal text-white"
                      : "text-muted hover:text-teal-primary hover:bg-canvas"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-mint-soft" : "text-teal-secondary/75"
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <span>{t(chapter.label)}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Bilingual Switcher (ID / EN) + All 13 Projects + Contact */}
          <div className="pointer-events-auto flex items-center gap-2">
            {/* Tactile Clay Language Toggle */}
            <div
              role="group"
              aria-label="Pilih Bahasa / Select Language"
              className="inline-flex items-center bg-surface clay-pill border border-line p-1 gap-0.5"
            >
              <Globe className="w-3.5 h-3.5 text-teal-secondary ml-1.5 mr-0.5 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang("id")}
                aria-pressed={lang === "id"}
                className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-bold transition-all ${
                  lang === "id"
                    ? "clay-mint text-teal-primary"
                    : "text-muted hover:text-teal-primary"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-bold transition-all ${
                  lang === "en"
                    ? "clay-mint text-teal-primary"
                    : "text-muted hover:text-teal-primary"
                }`}
              >
                EN
              </button>
            </div>

            {onOpenIndexDrawer && (
              <button
                type="button"
                onClick={onOpenIndexDrawer}
                className="hidden sm:inline-flex items-center gap-1.5 bg-surface clay-pill border border-line hover:border-teal-secondary/40 text-teal-primary text-xs font-semibold px-3.5 py-2"
              >
                <FolderKanban className="w-3.5 h-3.5 text-teal-secondary" />
                <span>{lang === "id" ? "13 Karya" : "13 Works"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="hidden md:inline-flex items-center gap-1.5 clay-btn-teal text-xs font-semibold px-4 py-2 rounded-full"
            >
              <Send className="w-3 h-3 text-mint-soft" />
              <span>{lang === "id" ? "Kontak" : "Contact"}</span>
            </button>

            {/* Mobile / Tablet Chapter Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle chapter navigation menu"
              className="lg:hidden inline-flex items-center gap-1.5 bg-surface clay-pill border border-line text-teal-primary px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-semibold"
            >
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full bg-mint-soft text-teal-primary font-bold">
                {activeChapter.number}
              </span>
              <span className="hidden sm:inline">{t(activeChapter.label)}</span>
              {mobileMenuOpen ? (
                <X className="w-4 h-4 text-teal-primary" />
              ) : (
                <Menu className="w-4 h-4 text-teal-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Lightweight Top Reading Progress Hairline */}
        <div className="w-full h-[2px] bg-transparent overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-primary via-teal-secondary to-emerald-400 origin-left will-change-transform"
            style={{ transform: `scaleX(${scrollRatio})` }}
          />
        </div>
      </header>

      {/* Mobile / Tablet Clay Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-teal-deep/25 flex items-start justify-end p-4 pt-16"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-sm clay-panel p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-teal-secondary" />
                <span className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                  {lang === "id" ? "Daftar Bab Portofolio" : "Portfolio Chapters"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-full clay-well text-muted hover:text-teal-primary"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              {NAV_CHAPTERS.map((chapter) => {
                const isActive = activeId === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleNavClick(chapter.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-left text-sm font-semibold transition-all ${
                      isActive
                        ? "clay-mint text-teal-primary"
                        : "hover:bg-canvas text-teal-primary/85"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-teal-secondary font-bold">
                        {chapter.number}
                      </span>
                      <span>{t(chapter.label)}</span>
                    </span>
                    {isActive && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-surface text-teal-primary">
                        {lang === "id" ? "Aktif" : "Active"}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-line flex items-center gap-2">
              {onOpenIndexDrawer && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenIndexDrawer();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-2xl clay-well text-xs font-bold text-teal-primary"
                >
                  <FolderKanban className="w-3.5 h-3.5 text-teal-secondary" />
                  <span>{lang === "id" ? "Indeks 13 Karya" : "13 Works Index"}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => handleNavClick("contact")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-2xl clay-btn-teal text-xs font-bold"
              >
                <Send className="w-3.5 h-3.5 text-mint-soft" />
                <span>{lang === "id" ? "Hubungi" : "Contact"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
