"use client";

import React, { useEffect } from "react";
import { PROJECTS_DATA, ProjectEntry } from "@/data/portfolioData";
import { ProjectVisual } from "./ProjectVisual";
import { useLanguage } from "./LanguageProvider";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Play,
  UserCheck,
  X,
} from "lucide-react";

interface ProjectDetailProps {
  project: ProjectEntry | null;
  onClose: () => void;
  onSelectProject: (project: ProjectEntry) => void;
}

export function ProjectDetail({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const ordered = [...PROJECTS_DATA].sort(
    (a, b) => Number(a.indexNumber) - Number(b.indexNumber)
  );
  const currentIdx = ordered.findIndex((p) => p.id === project.id);
  const prevProject =
    ordered[(currentIdx - 1 + ordered.length) % ordered.length];
  const nextProject = ordered[(currentIdx + 1) % ordered.length];
  const liveHost = project.liveUrl
    ? (() => {
        try {
          return new URL(project.liveUrl).host;
        } catch {
          return project.liveUrl;
        }
      })()
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      data-lenis-prevent
      className="editions-modal-backdrop fixed inset-0 z-50 bg-teal-deep/45 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        key={project.id}
        onClick={(e) => e.stopPropagation()}
        className="editions-modal-panel relative w-full max-w-4xl max-h-[94dvh] sm:max-h-[92vh] overflow-y-auto clay-panel rounded-b-none sm:rounded-[32px] mt-auto sm:my-auto safe-bottom-dock"
      >
        {/* Sticky Top Modal Bar */}
        <div className="sticky top-0 z-30 bg-surface border-b border-line px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-xs font-bold px-3 py-1 rounded-full clay-mint text-teal-primary shrink-0">
              #{project.indexNumber}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-teal-secondary font-bold truncate">
              {t(project.categoryLabel)}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail modal"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full clay-well hover:bg-mint-soft/70 text-xs font-bold text-teal-primary transition-colors"
          >
            <span>{lang === "id" ? "Tutup" : "Close"}</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
          {/* Title & Overview */}
          <div className="space-y-3">
            {project.aliases && project.aliases.length > 0 && (
              <p className="font-mono text-xs text-teal-secondary font-semibold">
                {lang === "id" ? "Dikenal juga sebagai: " : "Also known as: "}
                {project.aliases.join(" · ")}
              </p>
            )}
            <h2
              id="project-detail-title"
              className="font-display text-2xl sm:text-4xl font-bold text-teal-primary tracking-tight leading-tight"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-teal-primary/85 leading-relaxed">
              {t(project.detail.overview)}
            </p>
            {project.liveUrl && (
              <div className="pt-1">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full clay-btn-teal text-xs sm:text-sm font-semibold"
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span>{lang === "id" ? "Main Sekarang" : "Play Now"}</span>
                  {liveHost && (
                    <span className="hidden sm:inline font-mono text-[11px] opacity-80">
                      {liveHost}
                    </span>
                  )}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            )}
          </div>

          {/* Full Uncropped Project Screenshot */}
          <div className="space-y-2.5">
            <ProjectVisual project={project} fullContain />
            <p className="font-mono text-[11px] text-muted flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-teal-secondary shrink-0" />
              <span>{t(project.detail.screenshotCaption)}</span>
            </p>
          </div>

          {/* Problem Statement & Proposed Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="clay-well rounded-3xl p-5 sm:p-6 space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-secondary font-bold">
                {lang === "id"
                  ? "01 / LATAR PERMASALAHAN"
                  : "01 / PROBLEM STATEMENT"}
              </span>
              <p className="text-sm text-teal-primary/90 leading-relaxed">
                {t(project.detail.problemStatement)}
              </p>
            </div>

            <div className="clay-mint rounded-3xl p-5 sm:p-6 space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-primary font-bold">
                {lang === "id"
                  ? "02 / SOLUSI YANG DIRANCANG"
                  : "02 / PROPOSED SOLUTION"}
              </span>
              <p className="text-sm text-teal-primary/90 leading-relaxed">
                {t(project.detail.proposedSolution)}
              </p>
            </div>
          </div>

          {/* Main Features & Technologies Used */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-7 clay-card p-5 sm:p-6 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-secondary font-bold">
                {lang === "id"
                  ? "03 / FITUR & KEUNGGULAN UTAMA"
                  : "03 / MAIN FEATURES & HIGHLIGHTS"}
              </span>
              <ul className="space-y-2.5">
                {project.detail.mainFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-teal-primary/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-secondary shrink-0 mt-0.5" />
                    <span>{t(feat)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 clay-well rounded-3xl p-5 sm:p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-teal-secondary font-bold">
                  <Layers className="w-3.5 h-3.5" />
                  <span>
                    {lang === "id"
                      ? "04 / TEKNOLOGI & BIDANG"
                      : "04 / TECHNOLOGIES & STACK"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full clay-mint text-teal-primary text-xs font-bold">
                    {t(project.categoryLabel)}
                  </span>
                  {project.detail.technologies.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full clay-card text-xs font-semibold text-teal-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-muted leading-relaxed border-t border-teal-primary/10 pt-3">
                {lang === "id"
                  ? "Dirancang & didokumentasikan sebagai bagian dari portofolio pengembangan perangkat lunak Aten."
                  : "Crafted & documented as part of Aten's software engineering & creative technology portfolio."}
              </p>
            </div>
          </div>

          {/* Development Process */}
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-secondary font-bold">
              {lang === "id"
                ? "05 / TAHAPAN PENGEMBANGAN"
                : "05 / DEVELOPMENT PROCESS"}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.detail.developmentProcess.map((stage, idx) => (
                <div key={idx} className="clay-card p-4 space-y-1.5">
                  <p className="font-mono text-xs font-bold text-teal-secondary">
                    {t(stage.step)}
                  </p>
                  <p className="text-xs text-teal-primary/85 leading-relaxed">
                    {t(stage.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Project Role & Contributions */}
          <div className="clay-lime rounded-3xl p-5 sm:p-6 space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-teal-primary font-bold">
              <UserCheck className="w-4 h-4 text-teal-secondary" />
              <span>
                {lang === "id"
                  ? "06 / PERAN & KONTRIBUSI"
                  : "06 / PROJECT ROLE & CONTRIBUTIONS"}
              </span>
            </div>
            <p className="text-sm font-semibold text-teal-primary leading-relaxed">
              {t(project.detail.roleAndContributions)}
            </p>
          </div>

          {/* Previous / Next Project Navigation */}
          <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl clay-card-interactive text-left"
            >
              <ArrowLeft className="w-4 h-4 text-teal-secondary shrink-0" />
              <div>
                <p className="font-mono text-[10px] text-muted uppercase font-semibold">
                  {lang === "id" ? "Sebelumnya" : "Previous"} · #
                  {prevProject.indexNumber}
                </p>
                <p className="text-xs font-bold text-teal-primary">
                  {prevProject.title}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="flex items-center justify-end gap-3 px-4 py-3 rounded-2xl clay-card-interactive text-right"
            >
              <div>
                <p className="font-mono text-[10px] text-muted uppercase font-semibold">
                  {lang === "id" ? "Berikutnya" : "Next"} · #
                  {nextProject.indexNumber}
                </p>
                <p className="text-xs font-bold text-teal-primary">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-teal-secondary shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
