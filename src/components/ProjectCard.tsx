"use client";

import React from "react";
import { ProjectEntry } from "@/data/portfolioData";
import { ProjectVisual } from "./ProjectVisual";
import { useLanguage } from "./LanguageProvider";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";

interface ProjectCardProps {
  project: ProjectEntry;
  onSelect: (project: ProjectEntry) => void;
  variant?: "standard" | "wide" | "spotlight" | "compact";
}

export function ProjectCard({
  project,
  onSelect,
  variant = "standard",
}: ProjectCardProps) {
  const { lang, t } = useLanguage();

  if (variant === "compact") {
    const isFeatured = Boolean(project.featured);
    return (
      <button
        type="button"
        onClick={() => onSelect(project)}
        className={`group w-full text-left p-4 sm:p-5 flex items-center gap-4 ${
          isFeatured
            ? "clay-lime clay-card-interactive"
            : "clay-card-interactive"
        }`}
      >
        {/* Mini Real Clay Thumbnail */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden clay-well shrink-0 flex items-center justify-center">
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
              project.imageOrientation === "portrait" ||
              project.imageOrientation === "panoramic"
                ? "object-contain p-1"
                : "object-cover object-top"
            }`}
          />
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm sm:text-[15px] font-bold text-teal-primary leading-snug group-hover:text-teal-secondary transition-colors">
              <span className="font-mono text-xs text-teal-secondary mr-1.5">
                {project.indexNumber}.
              </span>
              {project.title}
            </h4>
            <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-teal-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5" />
          </div>
          <p className="text-xs text-muted leading-relaxed line-clamp-2">
            {t(project.summary)}
          </p>
          <div className="pt-0.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-teal-secondary/90 font-semibold">
            <span>{t(project.categoryLabel)}</span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity font-bold">
              {lang === "id" ? "Lihat Cerita →" : "View Story →"}
            </span>
          </div>
        </div>
      </button>
    );
  }

  if (variant === "spotlight") {
    return (
      <div
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(project);
          }
        }}
        className="editions-project-card group cursor-pointer clay-lime clay-card-interactive rounded-[32px] p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full clay-btn-teal font-mono text-[11px] font-semibold">
                <Sparkles className="w-3 h-3 text-mint-soft" />
                <span>
                  {project.featured
                    ? lang === "id"
                      ? `KARYA UNGGULAN PAMERAN · #${project.indexNumber}`
                      : `FLAGSHIP EXHIBITION · #${project.indexNumber}`
                    : lang === "id"
                      ? `GAME INTERAKTIF · #${project.indexNumber}`
                      : `INTERACTIVE GAME · #${project.indexNumber}`}
                </span>
              </span>
              {project.aliases?.[0] && (
                <span className="px-3 py-1 rounded-full clay-card font-mono text-[11px] text-teal-primary font-semibold">
                  {project.aliases[0]}
                </span>
              )}
            </div>

            <h3 className="font-display text-2xl sm:text-4xl font-bold text-teal-primary tracking-tight leading-tight group-hover:text-teal-secondary transition-colors">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base text-teal-primary/85 leading-relaxed">
              {t(project.summary)}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.detail.technologies.slice(0, 4).map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 rounded-full clay-card text-xs font-semibold text-teal-primary"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full clay-btn-teal text-xs sm:text-sm font-semibold">
                <span>
                  {lang === "id"
                    ? "Buka Cerita & Detail Karya"
                    : "View Story & Overview"}
                </span>
                <ArrowUpRight className="w-4 h-4 text-mint-soft" />
              </span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full clay-card text-xs sm:text-sm font-semibold text-teal-primary hover:text-teal-secondary transition-colors"
                >
                  <Play className="w-4 h-4 text-teal-secondary" />
                  <span>{lang === "id" ? "Main Sekarang" : "Play Now"}</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ProjectVisual project={project} size="lg" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "wide") {
    return (
      <div
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(project);
          }
        }}
        className="editions-project-card group cursor-pointer clay-card-interactive rounded-[28px] p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
      >
        <div className="md:col-span-7">
          <ProjectVisual project={project} size="md" />
        </div>
        <div className="md:col-span-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full clay-mint text-teal-primary font-bold">
              #{project.indexNumber} · {t(project.categoryLabel)}
            </span>
            <span className="w-8 h-8 rounded-full clay-well flex items-center justify-center group-hover:bg-teal-primary group-hover:text-white transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          <h4 className="font-display text-xl sm:text-2xl font-bold text-teal-primary leading-snug group-hover:text-teal-secondary transition-colors">
            {project.title}
          </h4>

          {project.aliases && project.aliases.length > 0 && (
            <p className="font-mono text-[11px] text-teal-secondary font-medium">
              {lang === "id" ? "Dikenal juga: " : "Also known as: "}
              {project.aliases.join(" · ")}
            </p>
          )}

          <p className="text-sm text-muted leading-relaxed">
            {t(project.summary)}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {project.detail.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full clay-well text-[11px] font-semibold text-teal-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-secondary group-hover:text-teal-primary">
              <span>{lang === "id" ? "Lihat Cerita Karya" : "View Story"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* Standard Claymorphism Card */
  return (
    <div
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="editions-project-card group cursor-pointer clay-card-interactive p-5 flex flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        <ProjectVisual project={project} size="sm" />

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-teal-secondary font-bold">
              #{project.indexNumber} · {t(project.categoryLabel)}
            </span>
            <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-teal-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>

          <h4 className="font-display text-lg sm:text-xl font-bold text-teal-primary leading-snug group-hover:text-teal-secondary transition-colors">
            {project.title}
          </h4>

          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            {t(project.summary)}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-semibold text-teal-primary">
        <span className="font-mono text-[11px] text-muted truncate max-w-[62%]">
          {project.detail.technologies.slice(0, 2).join(" · ")}
        </span>
        <span className="text-teal-secondary group-hover:underline shrink-0 font-bold">
          {lang === "id" ? "Lihat Cerita →" : "View Story →"}
        </span>
      </div>
    </div>
  );
}
