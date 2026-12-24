"use client";

import React from "react";
import { ProjectEntry } from "@/data/portfolioData";

interface ProjectVisualProps {
  project: ProjectEntry;
  size?: "sm" | "md" | "lg";
  /** When true (inside ProjectDetail modal), shows full uncropped screenshot */
  fullContain?: boolean;
}

export function ProjectVisual({
  project,
  size = "md",
  fullContain = false,
}: ProjectVisualProps) {
  const isPortrait = project.imageOrientation === "portrait";
  const isPanoramic = project.imageOrientation === "panoramic";

  if (fullContain) {
    return (
      <div className="relative w-full rounded-3xl overflow-hidden clay-well bg-blueprint-grid-dense p-3 sm:p-5 flex items-center justify-center">
        <img
          src={project.imageUrl}
          alt={project.title}
          loading="lazy"
          className={`rounded-2xl border border-line/80 ${
            isPortrait
              ? "max-h-[540px] w-auto object-contain"
              : "w-full max-h-[520px] object-contain"
          }`}
        />
      </div>
    );
  }

  const heightClass =
    size === "lg"
      ? "h-64 sm:h-80"
      : size === "md"
      ? "h-52 sm:h-64"
      : "h-44 sm:h-48";

  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden clay-well bg-blueprint-grid-dense select-none group-hover:border-teal-secondary/40 transition-colors`}
    >
      {/* Clay Index Badge */}
      <div className="absolute top-2.5 left-2.5 z-20 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface border border-line font-mono text-[10px] font-bold text-teal-primary shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-secondary" />
          <span>#{project.indexNumber}</span>
        </span>
      </div>

      {/* Portrait Mobile App Presentation */}
      {isPortrait ? (
        <div className="w-full h-full flex items-center justify-center p-3 bg-gradient-to-b from-mint-soft/45 via-canvas to-pastel-green/40">
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="h-full w-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      ) : isPanoramic ? (
        /* Panoramic Wide Banner Screenshot Presentation */
        <div className="w-full h-full flex items-center justify-center p-3 bg-gradient-to-br from-slate-900/95 via-teal-deep to-slate-900">
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="w-full h-auto max-h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        /* Standard Desktop Web / Game Screenshot Presentation */
        <img
          src={project.imageUrl}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}
