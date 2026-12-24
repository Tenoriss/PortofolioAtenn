"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LEARNING_JOURNEY_DATA } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import { BookOpen, Compass, GraduationCap, Rocket } from "lucide-react";

export function JourneySection() {
  const { prefersReducedMotion } = useSmoothScroll();
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 72%",
              scrub: 0.4,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>(".journey-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, scale: 0.96, opacity: 0.25 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: "top 64%",
              scrub: 0.35,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-20 sm:py-32 px-3.5 sm:px-6 lg:px-10 bg-canvas bg-blueprint-grid border-t border-line"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-teal-secondary font-bold">
              <span className="px-2.5 py-0.5 rounded-full clay-mint text-teal-primary">
                {lang === "id" ? "BAB 06" : "CHAPTER 06"}
              </span>
              <span>
                {lang === "id"
                  ? "PERJALANAN BELAJAR & CATATAN TUMBUH"
                  : "LEARNING JOURNEY & BUILDER'S LOG"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-teal-primary leading-[1.08]">
              {lang === "id"
                ? "Bertumbuh lewat sistem nyata, iterasi, dan rasa ingin tahu."
                : "Growing through coursework, prototypes, and curiosity."}
            </h2>
          </div>

          <span className="font-mono text-xs px-4 py-2 rounded-full clay-card text-teal-secondary font-bold self-start md:self-auto">
            STIKOM Yos Sudarso · Purwokerto
          </span>
        </div>

        {/* Claymorphism Timeline Cards */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-teal-secondary/20 space-y-6">
          {/* Scroll-Scrubbed Active Timeline Rail (GPU scaleY) */}
          <div
            ref={lineFillRef}
            aria-hidden="true"
            className="pointer-events-none absolute -left-[2px] top-0 bottom-0 w-[2px] bg-teal-secondary origin-top will-change-transform"
          />
          {LEARNING_JOURNEY_DATA.map((item, idx) => {
            const Icon =
              item.categoryKey === "Foundation"
                ? GraduationCap
                : item.categoryKey === "Milestone"
                ? Rocket
                : item.categoryKey === "Current Exploration"
                ? Compass
                : BookOpen;

            return (
              <div
                key={item.id}
                className="journey-card relative clay-panel p-6 sm:p-7"
              >
                {/* Clay Timeline Node */}
                <span className="absolute -left-[37px] sm:-left-[53px] top-7 w-7 h-7 rounded-full clay-mint border-2 border-teal-secondary flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-primary" />
                </span>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="inline-flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-teal-secondary">
                      0{idx + 1} · {t(item.phase)}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full clay-well font-mono text-[11px] text-teal-primary font-semibold self-start sm:self-auto">
                    <Icon className="w-3.5 h-3.5 text-teal-secondary" />
                    <span>{t(item.categoryLabel)}</span>
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-teal-primary">
                  {t(item.title)}
                </h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed mt-2">
                  {t(item.description)}
                </p>

                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-line">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full clay-well text-[11px] font-semibold text-teal-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
