"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE_DATA } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import {
  BookOpen,
  Compass,
  Cpu,
  Gamepad2,
  GraduationCap,
  Layers,
  MapPin,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";

const INTEREST_ICONS: Record<string, React.ReactNode> = {
  web: <Layers className="w-4 h-4 text-teal-secondary" />,
  mobile: <Smartphone className="w-4 h-4 text-teal-secondary" />,
  uiux: <Compass className="w-4 h-4 text-teal-secondary" />,
  ai: <Sparkles className="w-4 h-4 text-teal-secondary" />,
  backend: <Cpu className="w-4 h-4 text-teal-secondary" />,
  interactive: <Wrench className="w-4 h-4 text-teal-secondary" />,
  gamedev: <Gamepad2 className="w-4 h-4 text-teal-secondary" />,
};

export function AboutSection() {
  const { prefersReducedMotion } = useSmoothScroll();
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const headerEl = sectionRef.current?.querySelector(".about-chapter-head");
      if (headerEl) {
        gsap.fromTo(
          headerEl,
          { y: 38, scale: 0.96, opacity: 0.25 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 92%",
              end: "top 58%",
              scrub: 0.4,
            },
          }
        );
      }

      // Editions-style smooth staggered cards entrance
      gsap.fromTo(
        ".about-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 sm:py-32 px-3.5 sm:px-6 lg:px-10 border-t border-line bg-canvas bg-blueprint-grid"
    >
      <div id="about-details" className="max-w-6xl mx-auto space-y-14">
        {/* Editorial Chapter Header */}
        <div className="about-chapter-head flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-line pb-8 will-change-transform">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-teal-secondary font-bold">
              <span className="px-2.5 py-0.5 rounded-full clay-mint text-teal-primary">
                {lang === "id" ? "BAB 02" : "CHAPTER 02"}
              </span>
              <span>
                {lang === "id" ? "TENTANG DEVELOPER" : "ABOUT THE DEVELOPER"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-teal-primary leading-[1.08]">
              {lang === "id"
                ? "Pembelajar sistem yang gemar membangun, menguji, dan menyempurnakan karya digital."
                : "Curious builder, student of systems, and explorer of interactive craft."}
            </h2>
          </div>

          <div className="flex items-center gap-3 clay-card px-4 py-3 self-start md:self-auto">
            <MapPin className="w-4 h-4 text-teal-secondary shrink-0" />
            <div className="text-xs">
              <p className="font-bold text-teal-primary">
                {PROFILE_DATA.education.institution}
              </p>
              <p className="text-muted">{PROFILE_DATA.education.location}</p>
            </div>
          </div>
        </div>

        {/* Asymmetric Two-Column Story (Editions Sticky Left + Flowing Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Clay Dossier Card */}
          <div className="about-reveal lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="clay-panel p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl clay-card border-2 border-teal-primary/80 p-1 flex items-center justify-center shrink-0">
                  <div className="w-full h-full rounded-xl overflow-hidden">
                    <img
                      src={PROFILE_DATA.avatarUrl}
                      alt="Foto profil Aten"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] px-2.5 py-0.5 rounded-full clay-lime text-teal-primary font-bold">
                    {lang === "id" ? "IDENTITAS PORTOFOLIO" : "DEVELOPER DOSSIER"}
                  </span>
                  <h3 className="text-2xl font-bold text-teal-primary mt-1">
                    {PROFILE_DATA.name}
                  </h3>
                  <p className="text-xs font-semibold text-teal-secondary">
                    {PROFILE_DATA.socials.github.handle} ·{" "}
                    {PROFILE_DATA.socials.instagram.handle}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl clay-well space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-teal-secondary font-bold">
                  <GraduationCap className="w-4 h-4" />
                  <span>{lang === "id" ? "Pendidikan" : "Education"}</span>
                </div>
                <p className="text-sm font-bold text-teal-primary">
                  {t(PROFILE_DATA.education.role)}
                </p>
                <p className="text-xs text-muted leading-relaxed">
                  {t(PROFILE_DATA.education.summary)}
                </p>
              </div>

              <div className="p-4 rounded-2xl clay-mint space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-teal-primary font-bold">
                  <BookOpen className="w-3.5 h-3.5 text-teal-secondary" />
                  <span>
                    {lang === "id" ? "Prinsip Pribadi" : "Personal Motto"}
                  </span>
                </div>
                <p className="text-sm italic font-bold text-teal-primary">
                  &ldquo;{PROFILE_DATA.personalStatement}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right Flowing Narrative, Philosophy & 7 Focus Areas */}
          <div className="lg:col-span-7 space-y-9">
            {/* Bio Narrative */}
            <div className="about-reveal clay-panel p-6 sm:p-8 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-secondary font-bold">
                {lang === "id" ? "PERKENALAN SINGKAT" : "INTRODUCTION"}
              </span>
              {PROFILE_DATA.shortBio.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base sm:text-lg text-teal-primary/90 leading-relaxed"
                >
                  {t(paragraph)}
                </p>
              ))}
            </div>

            {/* Developer Philosophy Pillars */}
            <div className="about-reveal space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-teal-secondary font-bold">
                  {lang === "id"
                    ? "FILOSOFI PENGEMBANGAN"
                    : "DEVELOPER PHILOSOPHY"}
                </h3>
                <span className="text-xs text-muted font-mono font-semibold">
                  {lang === "id" ? "03 PRINSIP" : "03 PRINCIPLES"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {PROFILE_DATA.philosophy.pillars.map((pillar) => (
                  <div
                    key={pillar.code}
                    className="clay-card p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full clay-well text-teal-secondary">
                        {pillar.code}
                      </span>
                      <h4 className="text-base font-bold text-teal-primary mt-3.5">
                        {t(pillar.title)}
                      </h4>
                    </div>
                    <p className="text-xs text-muted leading-relaxed mt-2.5">
                      {t(pillar.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical & Creative Interests */}
            <div className="about-reveal space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-teal-secondary font-bold">
                  {lang === "id"
                    ? "MINAT TEKNIS & KREATIF"
                    : "TECHNICAL & CREATIVE INTERESTS"}
                </h3>
                <span className="text-xs text-muted font-mono font-semibold">
                  {PROFILE_DATA.interests.length}{" "}
                  {lang === "id" ? "BIDANG FOKUS" : "FOCUS AREAS"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PROFILE_DATA.interests.map((interest) => (
                  <div
                    key={interest.id}
                    className="group clay-card p-4 flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-2xl clay-mint flex items-center justify-center shrink-0">
                      {INTEREST_ICONS[interest.id] ?? (
                        <Sparkles className="w-4 h-4 text-teal-secondary" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-teal-primary">
                        {t(interest.label)}
                      </h4>
                      <p className="text-xs text-muted leading-relaxed">
                        {t(interest.detail)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
