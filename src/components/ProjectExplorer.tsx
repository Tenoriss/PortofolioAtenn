"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  ProjectCategoryId,
  ProjectEntry,
} from "@/data/portfolioData";
import { ProjectCategory } from "./ProjectCategory";
import { ProjectCard } from "./ProjectCard";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import { LayoutGrid, ListOrdered, Rocket, Search } from "lucide-react";

interface ProjectExplorerProps {
  onSelectProject: (project: ProjectEntry) => void;
  externalViewMode?: "editions" | "index" | null;
  onResetExternalViewMode?: () => void;
}

const CATEGORY_PROJECT_ORDER: Record<ProjectCategoryId, string[]> = {
  "web-development": ["kios-mama", "scoody", "absensi-mahasiswa-informasi-b"],
  "mobile-development": ["mamyukk"],
  "ai-development": ["axonai", "synapse-ai-studio"],
  "education-technology": ["karsa", "code-quest-kids"],
  "interactive-technology": ["nexoraland", "tenggat-80k"],
  "business-systems": ["agrinusa", "nirvaumkm"],
  "data-ux": ["facesmart-attendance", "ui-ux-pulse"],
};

export function ProjectExplorer({
  onSelectProject,
  externalViewMode,
  onResetExternalViewMode,
}: ProjectExplorerProps) {
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  const [viewMode, setViewMode] = useState<"editions" | "index">("editions");
  const [activeCatId, setActiveCatId] =
    useState<ProjectCategoryId>("web-development");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    if (externalViewMode) {
      setViewMode(externalViewMode);
      onResetExternalViewMode?.();
    }
  }, [externalViewMode, onResetExternalViewMode]);

  useEffect(() => {
    if (viewMode !== "editions") return;
    let ticking = false;

    const updateCat = () => {
      const anchorY = window.innerHeight * 0.42;
      for (const cat of PROJECT_CATEGORIES) {
        const el = document.getElementById(`cat-${cat.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= anchorY && rect.bottom >= 120) {
            setActiveCatId(cat.id);
          }
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateCat);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [viewMode]);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      viewMode !== "editions" ||
      typeof window === "undefined"
    ) {
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>(".project-category-block");
      blocks.forEach((block) => {
        // Shopify Editions-style scrub-linked tactile sheet rise + scale
        gsap.fromTo(
          block,
          { y: 54, scale: 0.945, opacity: 0.35 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 95%",
              end: "top 58%",
              scrub: 0.45,
            },
          }
        );

        // Staggered inner project cards entrance inside each category sheet
        const innerCards = block.querySelectorAll(".editions-project-card");
        if (innerCards.length > 0) {
          gsap.fromTo(
            innerCards,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: block,
                start: "top 78%",
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, viewMode]);

  const handleJumpToCategory = (catId: ProjectCategoryId) => {
    setViewMode("editions");
    setActiveCatId(catId);
    setTimeout(() => {
      scrollTo(`#cat-${catId}`, -110);
    }, 40);
  };

  const sortedIndexProjects = [...PROJECTS_DATA]
    .sort((a, b) => Number(a.indexNumber) - Number(b.indexNumber))
    .filter((p) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.id.toLowerCase().includes(q) ||
        p.summary.en.toLowerCase().includes(q) ||
        p.categoryLabel.id.toLowerCase().includes(q) ||
        p.categoryLabel.en.toLowerCase().includes(q) ||
        p.indexNumber.includes(q) ||
        (p.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false)
      );
    });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 sm:py-32 px-3.5 sm:px-6 lg:px-10 bg-canvas bg-blueprint-grid border-t border-line"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-teal-secondary font-bold">
              <span className="px-2.5 py-0.5 rounded-full clay-mint text-teal-primary">
                {lang === "id" ? "BAB 04" : "CHAPTER 04"}
              </span>
              <span>
                {lang === "id"
                  ? "EKSPLORER KARYA · 14 PROYEK PILIHAN"
                  : "PROJECT EXPLORER · 14 SELECTED WORKS"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-teal-primary leading-[1.08]">
              {lang === "id"
                ? "Tujuh bidang keahlian. Empat belas karya nyata."
                : "Seven disciplines. Fourteen hands-on creations."}
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {lang === "id" ? (
                <>
                  Telusuri karya portofolio Aten per bab pada mode{" "}
                  <strong className="text-teal-primary font-bold">
                    7 Kategori Edisi
                  </strong>
                  , atau beralih ke{" "}
                  <strong className="text-teal-primary font-bold">
                    Indeks 01–14
                  </strong>{" "}
                  untuk pencarian cepat. Klik kartu mana pun untuk membaca cerita
                  lengkapnya.
                </>
              ) : (
                <>
                  Explore Aten&apos;s portfolio curated by chapter in{" "}
                  <strong className="text-teal-primary font-bold">
                    7 Categories Showcase
                  </strong>{" "}
                  mode, or switch to the{" "}
                  <strong className="text-teal-primary font-bold">
                    01–14 Blueprint Index
                  </strong>
                  . Click any card to inspect its full screenshot &amp; story.
                </>
              )}
            </p>
          </div>

          {/* Clay View Mode Switcher */}
          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center p-1.5 rounded-full clay-card self-stretch sm:self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("editions")}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold transition-all ${
                viewMode === "editions"
                  ? "clay-btn-teal text-white"
                  : "text-muted hover:text-teal-primary"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {lang === "id" ? "7 Kategori Edisi" : "7 Categories"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold transition-all ${
                viewMode === "index"
                  ? "clay-btn-teal text-white"
                  : "text-muted hover:text-teal-primary"
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {lang === "id" ? "Indeks 01–14" : "01–14 Index"}
              </span>
            </button>
          </div>
        </div>

        {/* Sticky Clay Category Sub-Navigation Bar (Shopify Editions Winter '26 Inspired) */}
        {viewMode === "editions" && (
          <div className="sticky top-[56px] sm:top-16 z-30 -mx-2 px-2 py-2">
            <div className="bg-surface clay-pill border border-line p-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar">
              {PROJECT_CATEGORIES.map((cat) => {
                const isActive = activeCatId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleJumpToCategory(cat.id)}
                    className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      isActive
                        ? "clay-mint text-teal-primary font-bold"
                        : "text-muted hover:text-teal-primary hover:bg-canvas"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-teal-secondary font-bold">
                      {cat.number}
                    </span>
                    <span>{t(cat.title)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* MODE A: 7 EDITORIAL CATEGORIES SHOWCASE */}
        {viewMode === "editions" ? (
          <div key="editions-mode" className="editions-view-swap space-y-12">
            {PROJECT_CATEGORIES.map((category) => {
              const orderedIds = CATEGORY_PROJECT_ORDER[category.id] ?? [];
              const catProjects = orderedIds
                .map((id) => PROJECTS_DATA.find((p) => p.id === id))
                .filter((p): p is ProjectEntry => Boolean(p));

              return (
                <ProjectCategory
                  key={category.id}
                  category={category}
                  projects={catProjects}
                  onSelectProject={onSelectProject}
                />
              );
            })}
          </div>
        ) : (
          /* MODE B: 01–14 BLUEPRINT ARCHIVE INDEX */
          <div
            key="index-mode"
            className="editions-view-swap clay-panel p-6 sm:p-8 lg:p-10 space-y-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl clay-lime flex items-center justify-center text-teal-primary shrink-0">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal-secondary font-bold">
                    {lang === "id"
                      ? "KARYA TERPILIH · 01 — 14"
                      : "SELECTED PROJECTS · 01 — 14"}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-teal-primary">
                    {lang === "id"
                      ? "Karya & Eksperimen Pilihan"
                      : "Selected Works & Experiments"}
                  </h3>
                </div>
              </div>

              {/* Clay Well Search Input */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === "id"
                      ? "Cari dari 14 karya..."
                      : "Search 14 projects..."
                  }
                  aria-label="Filter 14 projects"
                  className="w-full pl-9 pr-4 py-2.5 rounded-full clay-well text-xs sm:text-sm text-teal-primary placeholder:text-muted focus:border-teal-secondary"
                />
              </div>
            </div>

            {sortedIndexProjects.length === 0 ? (
              <div className="text-center py-12 space-y-2">
                <p className="text-sm font-bold text-teal-primary">
                  {lang === "id"
                    ? `Tidak ada karya yang cocok dengan "${searchQuery}".`
                    : `No matching project found for "${searchQuery}".`}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs font-bold text-teal-secondary underline"
                >
                  {lang === "id" ? "Reset pencarian" : "Reset filter"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sortedIndexProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={onSelectProject}
                    variant="compact"
                  />
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-line text-center">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted">
                {lang === "id"
                  ? "DIBUAT DENGAN SEMANGAT EKSPLORASI · KLIK KARTU UNTUK TAMPILAN & PENJELASAN LENGKAP"
                  : "CRAFTED WITH A SPIRIT OF EXPLORATION · CLICK ANY CARD FOR FULL SCREENSHOT & STORY"}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
