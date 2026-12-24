"use client";

import React, { useState } from "react";
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from "@/components/SmoothScrollProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { EditionsFloatingDock } from "@/components/EditionsFloatingDock";
import { TinkiMascot } from "@/components/TinkiMascot";
import { HeroAndRadialTransition } from "@/components/HeroAndRadialTransition";
import { AboutSection } from "@/components/AboutSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { ProjectDetail } from "@/components/ProjectDetail";
import { ExperimentsSection } from "@/components/ExperimentsSection";
import { JourneySection } from "@/components/JourneySection";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { PROJECTS_DATA, ProjectEntry } from "@/data/portfolioData";

function PortfolioStorybookContent() {
  const { scrollTo } = useSmoothScroll();
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null
  );
  const [externalViewMode, setExternalViewMode] = useState<
    "editions" | "index" | null
  >(null);

  const handleOpenAll13Index = () => {
    setExternalViewMode("index");
    setTimeout(() => {
      scrollTo("#projects", -24);
    }, 30);
  };

  const handleOpenNexoraSpotlight = () => {
    const nexora = PROJECTS_DATA.find((p) => p.id === "nexoraland");
    if (nexora) {
      setSelectedProject(nexora);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Sticky Claymorphism Chapter Navigation + ID/EN Toggle */}
      <Navbar onOpenIndexDrawer={handleOpenAll13Index} />

      {/* Main Personal Portfolio Storybook Flow */}
      <main className="flex-1">
        {/* Chapter 01 — Personal Portfolio Cover + Editions Radial Portal Transition */}
        <HeroAndRadialTransition
          onSelectFeaturedProject={handleOpenNexoraSpotlight}
        />

        {/* Chapter 02 — About Aten */}
        <AboutSection />

        {/* Chapter 03 — Tech Stack */}
        <TechStackSection />

        {/* Chapter 04 — Project Explorer (7 Categories + 01–13 Index) */}
        <ProjectExplorer
          onSelectProject={(project) => setSelectedProject(project)}
          externalViewMode={externalViewMode}
          onResetExternalViewMode={() => setExternalViewMode(null)}
        />

        {/* Chapter 05 — Experiments & Creative Explorations */}
        <ExperimentsSection />

        {/* Chapter 06 — Learning Journey */}
        <JourneySection />

        {/* Chapter 07 — Contact & Personal Portfolio Footer */}
        <ContactAndFooter />
      </main>

      {/* Editions-Style Bottom Chapter Progress Pill */}
      <EditionsFloatingDock />

      {/* Tinki — Lightweight Clay Portfolio Guide Mascot (with Hide / Show toggle) */}
      <TinkiMascot selectedProject={selectedProject} />

      {/* Interactive Project Detail Modal (Screenshot + Full Story) */}
      <ProjectDetail
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <PortfolioStorybookContent />
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}
