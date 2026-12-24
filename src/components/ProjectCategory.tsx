"use client";

import React from "react";
import { CategoryMeta, ProjectEntry } from "@/data/portfolioData";
import { ProjectCard } from "./ProjectCard";
import { useLanguage } from "./LanguageProvider";

interface ProjectCategoryProps {
  category: CategoryMeta;
  projects: ProjectEntry[];
  onSelectProject: (project: ProjectEntry) => void;
}

export function ProjectCategory({
  category,
  projects,
  onSelectProject,
}: ProjectCategoryProps) {
  const { lang, t } = useLanguage();

  return (
    <article
      id={`cat-${category.id}`}
      className="project-category-block editions-chapter-sheet scroll-mt-28 sm:scroll-mt-32 rounded-[26px] sm:rounded-[34px] border p-4 sm:p-8 lg:p-10"
      style={{
        backgroundColor: category.accentBg,
        borderColor: category.accentBorder,
        boxShadow:
          "0 16px 36px -14px rgba(7, 61, 69, 0.09), inset 0 2.5px 0 rgba(255, 255, 255, 0.88), inset 0 -5px 12px rgba(7, 61, 69, 0.04)",
      }}
    >
      {/* Category Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-teal-primary/10 pb-6 mb-8">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full clay-card text-teal-primary">
              {lang === "id"
                ? `BAB 04.${Number(category.number)}`
                : `CHAPTER 04.${Number(category.number)}`}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-teal-secondary font-bold">
              {lang === "id"
                ? `KATEGORI ${category.number} · ${projects.length} KARYA`
                : `CATEGORY ${category.number} · ${projects.length} ${
                    projects.length === 1 ? "PROJECT" : "PROJECTS"
                  }`}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-4xl font-bold text-teal-primary tracking-tight">
            {t(category.title)}
          </h3>
          <p className="text-sm sm:text-base font-medium text-teal-primary/80">
            {t(category.subtitle)}
          </p>
        </div>

        <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed clay-card rounded-2xl p-4">
          {t(category.introduction)}
        </p>
      </div>

      {/* Distinct Composition per Category */}
      {renderCategoryComposition(category, projects, onSelectProject)}
    </article>
  );
}

function renderCategoryComposition(
  category: CategoryMeta,
  projects: ProjectEntry[],
  onSelectProject: (project: ProjectEntry) => void
) {
  switch (category.layoutVariant) {
    case "editorial-trio": {
      const [first, ...rest] = projects;
      return (
        <div className="space-y-5">
          {first && (
            <ProjectCard
              project={first}
              onSelect={onSelectProject}
              variant="wide"
            />
          )}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {rest.map((p) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  onSelect={onSelectProject}
                  variant="standard"
                />
              ))}
            </div>
          )}
        </div>
      );
    }

    case "mobile-spotlight": {
      return (
        <div className="space-y-5">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onSelect={onSelectProject}
              variant="wide"
            />
          ))}
        </div>
      );
    }

    case "ai-duet": {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {projects.map((p) => (
            <div key={p.id} className="lg:col-span-6">
              <ProjectCard
                project={p}
                onSelect={onSelectProject}
                variant="standard"
              />
            </div>
          ))}
        </div>
      );
    }

    case "edtech-pair": {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onSelect={onSelectProject}
              variant="standard"
            />
          ))}
        </div>
      );
    }

    case "flagship-island": {
      return (
        <div className="space-y-5">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onSelect={onSelectProject}
              variant="spotlight"
            />
          ))}
        </div>
      );
    }

    case "systems-grid": {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onSelect={onSelectProject}
              variant="standard"
            />
          ))}
        </div>
      );
    }

    case "ux-split":
    default: {
      return (
        <div className="space-y-5">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onSelect={onSelectProject}
              variant="wide"
            />
          ))}
        </div>
      );
    }
  }
}
