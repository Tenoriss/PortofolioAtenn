"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TECH_STACK_DATA, TechItem } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import { Code, Cpu, Figma, Layers, Smartphone, Terminal } from "lucide-react";

const GROUP_TABS: Array<{
  key: "all" | TechItem["groupKey"];
  label: { id: string; en: string };
}> = [
  { key: "all", label: { id: "Semua", en: "All" } },
  { key: "languages", label: { id: "Bahasa", en: "Languages" } },
  { key: "frontend", label: { id: "Frontend & Mobile", en: "Frontend & Mobile" } },
  { key: "backend", label: { id: "Backend & Styling", en: "Backend & Styling" } },
  { key: "design", label: { id: "Desain", en: "Design" } },
];

function getTechIcon(id: string) {
  switch (id) {
    case "javascript":
    case "typescript":
      return <Code className="w-4 h-4 text-teal-secondary" />;
    case "python":
    case "fastapi":
      return <Terminal className="w-4 h-4 text-teal-secondary" />;
    case "flutter":
      return <Smartphone className="w-4 h-4 text-teal-secondary" />;
    case "figma":
      return <Figma className="w-4 h-4 text-teal-secondary" />;
    case "react":
    case "tailwind":
    default:
      return <Layers className="w-4 h-4 text-teal-secondary" />;
  }
}

export function TechStackSection() {
  const { prefersReducedMotion } = useSmoothScroll();
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<
    "all" | TechItem["groupKey"]
  >("all");

  const filteredStack =
    selectedGroup === "all"
      ? TECH_STACK_DATA
      : TECH_STACK_DATA.filter((item) => item.groupKey === selectedGroup);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tech-card-item",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-3.5 sm:px-6 lg:px-10 bg-surface border-t border-line"
    >
      <div className="max-w-6xl mx-auto space-y-11">
        {/* Header + Clay Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-teal-secondary font-bold">
              <span className="px-2.5 py-0.5 rounded-full clay-lime text-teal-primary">
                {lang === "id" ? "BAB 03" : "CHAPTER 03"}
              </span>
              <span>
                {lang === "id" ? "TECH STACK & PERANGKAT" : "TECH STACK & TOOLKIT"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-teal-primary leading-[1.1]">
              {lang === "id"
                ? "Teknologi yang aktif dieksplorasi & digunakan."
                : "Tools currently in rotation."}
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {lang === "id"
                ? "Bahasa pemrograman, framework, dan perangkat desain yang kupakai merancang proyek perkuliahan maupun eksperimen pribadi."
                : "Languages, frameworks, and design tools Aten actively explores and builds with across coursework and personal prototypes."}
            </p>
          </div>

          {/* Clay Group Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technologies by group"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          >
            {GROUP_TABS.map((tab) => {
              const active = selectedGroup === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedGroup(tab.key)}
                  className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? "clay-btn-teal text-white"
                      : "clay-well text-muted hover:text-teal-primary"
                  }`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blueprint Reference Clay Pill Strip */}
        <div className="clay-well rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-4 h-4 text-teal-secondary shrink-0" />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted font-bold">
              {lang === "id" ? "RINGKASAN TECH STACK" : "CORE STACK SNAPSHOT"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {TECH_STACK_DATA.map((tech) => (
              <span
                key={tech.id}
                className="px-3.5 py-1.5 rounded-full clay-mint text-xs font-bold text-teal-primary"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* Claymorphism Stack Grid */}
        <div
          key={selectedGroup}
          className="editions-view-swap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {filteredStack.map((item, idx) => (
            <div
              key={item.id}
              className="tech-card-item clay-card-interactive p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl clay-mint flex items-center justify-center">
                    {getTechIcon(item.id)}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full clay-well text-muted font-semibold">
                    0{idx + 1} · {t(item.tag)}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-teal-secondary font-bold">
                    {t(item.groupLabel)}
                  </p>
                  <h3 className="text-lg font-bold text-teal-primary mt-0.5">
                    {item.name}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-muted leading-relaxed border-t border-line pt-3">
                {t(item.context)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
