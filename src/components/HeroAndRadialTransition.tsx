"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE_DATA } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import {
  ArrowDown,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";

interface HeroAndRadialTransitionProps {
  onSelectFeaturedProject?: () => void;
}

export function HeroAndRadialTransition({
  onSelectFeaturedProject,
}: HeroAndRadialTransitionProps) {
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();
  const { lang, t } = useLanguage();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const floatPillTLRef = useRef<HTMLDivElement | null>(null);
  const floatPillTRRef = useRef<HTMLDivElement | null>(null);
  const floatPillBLRef = useRef<HTMLDivElement | null>(null);
  const floatPillBRRef = useRef<HTMLDivElement | null>(null);
  const outerHaloRef = useRef<HTMLDivElement | null>(null);
  const portalIrisRingRef = useRef<HTMLDivElement | null>(null);
  const corePortalOrbRef = useRef<HTMLDivElement | null>(null);
  const revealMaskLayerRef = useRef<HTMLDivElement | null>(null);
  const nextChapterInnerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const stage = stageRef.current;
      const heroContent = heroContentRef.current;
      const outerHalo = outerHaloRef.current;
      const irisRing = portalIrisRingRef.current;
      const coreOrb = corePortalOrbRef.current;
      const revealLayer = revealMaskLayerRef.current;
      const nextInner = nextChapterInnerRef.current;

      if (
        !stage ||
        !heroContent ||
        !outerHalo ||
        !irisRing ||
        !coreOrb ||
        !revealLayer ||
        !nextInner
      ) {
        return;
      }

      // Crisp GPU-only entrance on first paint
      gsap.fromTo(
        ".hero-stagger",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // Responsive breakpoint-aware matchMedia:
      // - Desktop/Tablet Landscape (min-width: 768px & min-height: 640px): Full pinned Camera Fly-Through + Radial Portal
      // - Phones / Short Landscape Screens: Natural full-height flow + lightweight scroll-scrubbed portal reveal (zero card clipping!)
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (min-height: 640px)", () => {
        gsap.set([outerHalo, irisRing, coreOrb], {
          scale: 0.15,
          opacity: 0,
          force3D: true,
        });

        gsap.set(revealLayer, {
          clipPath: "circle(0% at 50% 50%)",
          webkitClipPath: "circle(0% at 50% 50%)",
        });

        gsap.set(nextInner, {
          scale: 0.84,
          y: 52,
          opacity: 0,
          force3D: true,
        });

        gsap.set(".prologue-card-item", {
          y: 34,
          scale: 0.94,
          opacity: 0,
          force3D: true,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=185%",
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        });

        if (floatPillTLRef.current) {
          tl.to(
            floatPillTLRef.current,
            { x: -120, y: -90, scale: 1.22, opacity: 0, duration: 0.36, ease: "power2.in" },
            0
          );
        }
        if (floatPillTRRef.current) {
          tl.to(
            floatPillTRRef.current,
            { x: 130, y: -85, scale: 1.24, opacity: 0, duration: 0.36, ease: "power2.in" },
            0.01
          );
        }
        if (floatPillBLRef.current) {
          tl.to(
            floatPillBLRef.current,
            { x: -115, y: 95, scale: 1.2, opacity: 0, duration: 0.38, ease: "power2.in" },
            0.02
          );
        }
        if (floatPillBRRef.current) {
          tl.to(
            floatPillBRRef.current,
            { x: 125, y: 95, scale: 1.22, opacity: 0, duration: 0.38, ease: "power2.in" },
            0.03
          );
        }

        tl.to(
          coreOrb,
          {
            opacity: 1,
            scale: 1.15,
            duration: 0.14,
            ease: "power2.out",
          },
          0.02
        )
          .to(
            irisRing,
            {
              opacity: 1,
              scale: 1.5,
              duration: 0.18,
              ease: "power2.out",
            },
            0.04
          )
          .to(
            outerHalo,
            {
              opacity: 0.85,
              scale: 2.1,
              duration: 0.22,
              ease: "power2.out",
            },
            0.05
          )
          .to(
            heroContent,
            {
              scale: 1.24,
              y: -26,
              opacity: 0,
              duration: 0.44,
              ease: "power2.inOut",
            },
            0.05
          )
          .to(
            outerHalo,
            {
              scale: 34,
              opacity: 0,
              duration: 0.52,
              ease: "power2.inOut",
            },
            0.14
          )
          .to(
            irisRing,
            {
              scale: 28,
              opacity: 0,
              duration: 0.52,
              ease: "power2.inOut",
            },
            0.17
          )
          .to(
            coreOrb,
            {
              scale: 24,
              opacity: 0.92,
              duration: 0.48,
              ease: "power2.inOut",
            },
            0.16
          )
          .to(
            revealLayer,
            {
              clipPath: "circle(150% at 50% 50%)",
              webkitClipPath: "circle(150% at 50% 50%)",
              duration: 0.58,
              ease: "power2.inOut",
            },
            0.18
          )
          .to(
            nextInner,
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.44,
              ease: "power3.out",
            },
            0.34
          )
          .to(
            ".prologue-card-item",
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.38,
              stagger: 0.06,
              ease: "power3.out",
            },
            0.44
          )
          .to(
            coreOrb,
            {
              opacity: 0,
              duration: 0.22,
              ease: "power2.out",
            },
            0.66
          );
      });

      // Mobile & Short-Screen Responsive Flow: zero content clipping, smooth radial reveal as user scrolls into Prologue
      mm.add("(max-width: 767px), (max-height: 639px)", () => {
        gsap.set([outerHalo, irisRing, coreOrb], { opacity: 0, scale: 0 });
        gsap.set(heroContent, { clearProps: "all" });
        gsap.set(revealLayer, {
          clipPath: "circle(22% at 50% 12%)",
          webkitClipPath: "circle(22% at 50% 12%)",
        });
        gsap.set(nextInner, { scale: 0.94, y: 28, opacity: 0.35 });
        gsap.set(".prologue-card-item", { y: 20, opacity: 0 });

        gsap.to(revealLayer, {
          clipPath: "circle(150% at 50% 35%)",
          webkitClipPath: "circle(150% at 50% 35%)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: revealLayer,
            start: "top 92%",
            end: "top 35%",
            scrub: 0.4,
          },
        });

        gsap.to(nextInner, {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: revealLayer,
            start: "top 90%",
            end: "top 42%",
            scrub: 0.4,
          },
        });

        gsap.to(".prologue-card-item", {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: revealLayer,
            start: "top 68%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    }, stageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div id="hero" className="bg-canvas bg-blueprint-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-12">
          <HeroCardContent
            lang={lang}
            t={t}
            onExploreProjects={() => scrollTo("#projects", -24)}
            onScrollNext={() => scrollTo("#about", -24)}
          />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
          <ChapterPreludeContent
            lang={lang}
            onContinueAbout={() => scrollTo("#about", -24)}
            onSelectFeaturedProject={onSelectFeaturedProject}
          />
        </div>
      </div>
    );
  }

  return (
    <div id="hero" className="relative w-full">
      <div
        ref={stageRef}
        className="editions-perspective-stage relative w-full md:min-h-screen overflow-hidden bg-canvas bg-blueprint-grid flex flex-col md:flex-row md:items-center md:justify-center"
      >
        {/* SPATIAL FLOATING EDITIONS CHAPTER PILLS (GPU-ONLY PARALLAX DEPTH) */}
        <div
          aria-hidden="true"
          className="hidden xl:block pointer-events-none absolute inset-0 z-10 max-w-[1440px] mx-auto"
        >
          <div
            ref={floatPillTLRef}
            className="absolute top-24 left-8 px-3.5 py-1.5 rounded-full clay-mint text-[11px] font-mono font-bold text-teal-primary will-change-transform"
          >
            01 · {lang === "id" ? "EDISI PORTOFOLIO" : "PORTFOLIO EDITION"}
          </div>
          <div
            ref={floatPillTRRef}
            className="absolute top-28 right-10 px-3.5 py-1.5 rounded-full clay-lime text-[11px] font-mono font-bold text-teal-primary will-change-transform"
          >
            13 {lang === "id" ? "KARYA PILIHAN" : "SELECTED WORKS"}
          </div>
          <div
            ref={floatPillBLRef}
            className="absolute bottom-14 left-12 px-3.5 py-1.5 rounded-full clay-card text-[11px] font-mono font-semibold text-teal-secondary will-change-transform"
          >
            WEB · MOBILE · AI · 3D
          </div>
          <div
            ref={floatPillBRRef}
            className="absolute bottom-16 right-12 px-3.5 py-1.5 rounded-full clay-card text-[11px] font-mono font-semibold text-teal-secondary will-change-transform"
          >
            PURWOKERTO · ID
          </div>
        </div>

        {/* AMBIENT CENTER PORTAL BEACON BEHIND HERO */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 w-72 h-72 sm:w-[440px] sm:h-[440px] top-24 md:top-auto rounded-full editions-iris-pulse"
          style={{
            background:
              "radial-gradient(circle, rgba(223,245,234,0.85) 0%, rgba(233,246,217,0.45) 42%, rgba(247,250,249,0) 72%)",
          }}
        />

        {/* LAYER 1: PERSONAL DEVELOPER PORTFOLIO HERO (CLAYMORPHISM EDITION) */}
        <div className="relative z-10 w-full md:min-h-screen flex items-center justify-center px-3.5 sm:px-6 lg:px-10 pt-20 sm:pt-24 pb-8 sm:pb-10">
          <div
            ref={heroContentRef}
            className="w-full max-w-6xl mx-auto will-change-transform"
          >
            <HeroCardContent
              lang={lang}
              t={t}
              onExploreProjects={() => scrollTo("#projects", -24)}
              onScrollNext={() => {
                if (window.innerWidth >= 768 && window.innerHeight >= 640) {
                  scrollTo(window.innerHeight * 1.65, 0);
                } else if (revealMaskLayerRef.current) {
                  scrollTo(revealMaskLayerRef.current, -64);
                }
              }}
            />
          </div>
        </div>

        {/* LAYER 2: CONCENTRIC SHOPIFY EDITIONS RADIAL PORTAL RINGS (PURE GPU TRANSFORM) */}
        <div
          aria-hidden="true"
          className="hidden md:flex pointer-events-none absolute inset-0 z-20 items-center justify-center overflow-hidden"
        >
          {/* Outer Soft Lime-Teal Portal Halo */}
          <div
            ref={outerHaloRef}
            className="absolute w-28 h-28 rounded-full border border-teal-secondary/25 will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(233,246,217,0.75) 0%, rgba(223,245,234,0.5) 55%, rgba(247,250,249,0) 100%)",
            }}
          />
          {/* Crisp Mint-Teal Iris Ring */}
          <div
            ref={portalIrisRingRef}
            className="absolute w-24 h-24 rounded-full border-2 border-teal-secondary/35 will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(223,245,234,0.94) 46%, rgba(22,124,130,0.28) 76%, rgba(247,250,249,0) 100%)",
            }}
          />
          {/* Pure Luminous White-Mint Light Core */}
          <div
            ref={corePortalOrbRef}
            className="absolute w-16 h-16 rounded-full will-change-transform"
            style={{
              background:
                "radial-gradient(circle, #FFFFFF 0%, #FFFFFF 48%, #DFF5EA 78%, rgba(233,246,217,0) 100%)",
            }}
          />
        </div>

        {/* LAYER 3: EDITIONS PROLOGUE CHAPTER REVEALED THROUGH RADIAL PORTAL */}
        <div
          ref={revealMaskLayerRef}
          className="relative md:absolute md:inset-0 z-30 w-full md:min-h-screen bg-surface bg-blueprint-grid-dense flex items-center justify-center px-3.5 sm:px-6 lg:px-10 py-14 md:pt-20 md:pb-10 border-t md:border-t-0 border-line will-change-[clip-path]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 24%, rgba(223, 245, 234, 0.72) 0%, rgba(233, 246, 217, 0.32) 40%, rgba(255, 255, 255, 0) 74%)",
            }}
          />

          <div
            ref={nextChapterInnerRef}
            className="relative z-10 w-full max-w-6xl mx-auto will-change-transform"
          >
            <ChapterPreludeContent
              lang={lang}
              onContinueAbout={() => scrollTo("#about", -20)}
              onSelectFeaturedProject={onSelectFeaturedProject}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * SUBCOMPONENT 1: CLAYMORPHISM PORTFOLIO HERO CARD
 * ============================================================================ */
function HeroCardContent({
  lang,
  t,
  onExploreProjects,
  onScrollNext,
}: {
  lang: "id" | "en";
  t: (v: { id: string; en: string }) => string;
  onExploreProjects: () => void;
  onScrollNext: () => void;
}) {
  return (
    <div className="clay-panel p-5 sm:p-9 lg:p-11 relative overflow-hidden">
      {/* Subtle Top-Right Soft Mint Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(223,245,234,0.9) 0%, rgba(233,246,217,0.4) 48%, transparent 72%)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Developer Identity */}
        <div className="lg:col-span-7 space-y-5">
          {/* Clay Identity Badges */}
          <div className="hero-stagger flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase clay-mint text-teal-secondary">
              {t(PROFILE_DATA.badges[0])}
            </span>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase clay-lime text-teal-primary">
              {t(PROFILE_DATA.badges[1])}
            </span>
          </div>

          {/* Developer Portrait Clay Frame + Greeting */}
          <div className="hero-stagger flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-[28px] clay-card border-2 border-teal-primary/85 p-1.5 relative group">
              <div className="w-full h-full rounded-[22px] overflow-hidden">
                <img
                  src={PROFILE_DATA.avatarUrl}
                  alt="Foto profil Aten"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full clay-mint border-2 border-surface flex items-center justify-center"
              >
                <span className="w-2 h-2 rounded-full bg-teal-secondary" />
              </span>
            </div>

            <div className="space-y-1.5">
              <h1 className="font-display text-[28px] sm:text-5xl lg:text-[50px] font-bold tracking-tight text-teal-primary leading-[1.08]">
                {t(PROFILE_DATA.greeting)}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-teal-secondary">
                {t(PROFILE_DATA.openingSubtitle)}
              </p>
            </div>
          </div>

          {/* Role Line */}
          <div className="hero-stagger flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs sm:text-sm font-semibold text-teal-secondary">
            {PROFILE_DATA.roles.map((role, idx) => (
              <React.Fragment key={role.en}>
                <span>{t(role)}</span>
                {idx < PROFILE_DATA.roles.length - 1 && (
                  <span aria-hidden="true" className="text-muted/60">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Personal Statement Clay Well */}
          <div className="hero-stagger clay-well rounded-2xl px-5 py-3.5">
            <p className="text-sm sm:text-base italic text-teal-primary/90 font-medium">
              &ldquo;{PROFILE_DATA.personalStatement}&rdquo;
            </p>
          </div>

          {/* Education & Exploration Summary */}
          <div className="hero-stagger space-y-2.5 text-sm text-teal-primary/85">
            <div className="flex items-start gap-3">
              <GraduationCap className="w-4 h-4 text-teal-secondary shrink-0 mt-1" />
              <p>
                {lang === "id" ? (
                  <>
                    Mahasiswa Sistem Informasi di{" "}
                    <strong className="font-bold text-teal-primary">
                      {PROFILE_DATA.education.institution}.
                    </strong>
                  </>
                ) : (
                  <>
                    Information Systems student at{" "}
                    <strong className="font-bold text-teal-primary">
                      {PROFILE_DATA.education.institution}.
                    </strong>
                  </>
                )}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Code2 className="w-4 h-4 text-teal-secondary shrink-0 mt-1" />
              <p>
                {lang === "id" ? (
                  <>
                    Mendalami{" "}
                    <strong className="font-bold text-teal-primary">
                      Pengembangan Web, Aplikasi Mobile, UI/UX, AI, &amp; Game 3D
                    </strong>{" "}
                    — mengeksplorasi Python, React, Flutter, dan sistem backend.
                  </>
                ) : (
                  <>
                    Interested in{" "}
                    <strong className="font-bold text-teal-primary">
                      Web Development, Mobile Apps, UI/UX, AI, and 3D Games
                    </strong>{" "}
                    — exploring Python, React, Flutter, and backend systems.
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Tactile Clay Social & Portfolio Buttons */}
          <div className="hero-stagger pt-1 flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE_DATA.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full clay-btn-teal text-xs sm:text-sm font-semibold"
            >
              <Github className="w-4 h-4" />
              <span>GitHub {PROFILE_DATA.socials.github.handle}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" />
            </a>

            <a
              href={PROFILE_DATA.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full clay-card-interactive text-teal-primary text-xs sm:text-sm font-semibold"
            >
              <Linkedin className="w-4 h-4 text-teal-secondary" />
              <span>LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted" />
            </a>

            <a
              href={PROFILE_DATA.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full btn-instagram-gradient text-white text-xs sm:text-sm font-semibold"
            >
              <Instagram className="w-4 h-4" />
              <span>{PROFILE_DATA.socials.instagram.handle}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            <a
              href={PROFILE_DATA.socials.email.url}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full clay-card-interactive text-teal-primary text-xs sm:text-sm font-semibold"
            >
              <Mail className="w-4 h-4 text-teal-secondary" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full clay-mint clay-pill text-teal-primary text-xs sm:text-sm font-bold"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-secondary" />
              <span>
                {lang === "id" ? "Jelajahi 13 Karya" : "Explore 13 Works"}
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Claymorphism Portfolio Edition Index Card */}
        <div className="lg:col-span-5">
          <div className="hero-stagger clay-well rounded-[28px] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-teal-primary/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-2xl clay-lime flex items-center justify-center text-teal-primary font-mono text-xs font-bold">
                  01
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal-secondary font-bold">
                    {lang === "id"
                      ? "PORTOFOLIO DEVELOPER"
                      : "DEVELOPER PORTFOLIO"}
                  </p>
                  <p className="text-sm font-bold text-teal-primary">
                    {lang === "id"
                      ? "Edisi Buku Cerita Digital"
                      : "Digital Storybook Edition"}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-full clay-card text-muted font-semibold">
                {lang === "id" ? "7 Bab" : "7 Chapters"}
              </span>
            </div>

            {/* Clay Stat Cards */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="clay-card rounded-2xl p-3.5">
                <p className="font-mono text-[10px] text-teal-secondary uppercase font-bold">
                  {lang === "id" ? "Koleksi Karya" : "Selected Works"}
                </p>
                <p className="text-lg font-bold text-teal-primary mt-0.5">
                  {lang === "id" ? "13 Proyek" : "13 Projects"}
                </p>
                <p className="text-[11px] text-muted mt-0.5">
                  {lang === "id" ? "7 kategori keahlian" : "Across 7 domains"}
                </p>
              </div>
              <div className="clay-lime rounded-2xl p-3.5">
                <p className="font-mono text-[10px] text-teal-primary uppercase font-bold">
                  {lang === "id" ? "Sorotan Utama" : "Spotlight"}
                </p>
                <p className="text-sm font-bold text-teal-primary mt-1 leading-snug">
                  NexoraLand
                </p>
                <p className="text-[11px] text-teal-primary/75 mt-0.5">
                  {lang === "id" ? "Game 3D · 8 Bioma" : "3D Web · 8 Biomes"}
                </p>
              </div>
            </div>

            {/* Scannable Instagram QR Clay Card */}
            <div className="clay-card rounded-2xl p-3.5 flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-xl bg-white border border-line p-1 shrink-0 flex items-center justify-center">
                <img
                  src={PROFILE_DATA.instagramQrUrl}
                  alt={`Scan QR Instagram ${PROFILE_DATA.socials.instagram.handle}`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-teal-secondary font-bold">
                  SCAN QR IG
                </p>
                <p className="text-sm font-bold text-teal-primary truncate">
                  {PROFILE_DATA.socials.instagram.handle}
                </p>
                <p className="text-xs text-muted">
                  {lang === "id"
                    ? "Ikuti keseharian & eksperimen di Instagram"
                    : "Follow creative updates on Instagram"}
                </p>
              </div>
            </div>

            {/* Scroll Activation Prompt */}
            <button
              type="button"
              onClick={onScrollNext}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-2xl clay-card-interactive text-left"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-secondary font-bold">
                  {lang === "id"
                    ? "GULIR UNTUK MASUK KE PORTAL EDISI"
                    : "SCROLL TO ENTER EDITION PORTAL"}
                </p>
                <p className="text-xs text-muted mt-0.5">
                  {lang === "id"
                    ? "Transisi kamera & portal cahaya menuju karya Aten"
                    : "Camera fly-through & radial portal into Aten's works"}
                </p>
              </div>
              <span className="w-8 h-8 rounded-full clay-mint text-teal-primary flex items-center justify-center group-hover:translate-y-0.5 transition-transform shrink-0">
                <ArrowDown className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * SUBCOMPONENT 2: PROLOGUE REVEALED INSIDE THE EXPANDING PORTAL
 * ============================================================================ */
function ChapterPreludeContent({
  lang,
  onContinueAbout,
  onSelectFeaturedProject,
}: {
  lang: "id" | "en";
  onContinueAbout: () => void;
  onSelectFeaturedProject?: () => void;
}) {
  return (
    <div className="max-w-5xl mx-auto text-center space-y-6 py-6">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full clay-mint text-teal-primary text-xs font-mono font-bold uppercase tracking-[0.18em]">
        <Sparkles className="w-3.5 h-3.5 text-teal-secondary" />
        <span>
          {lang === "id"
            ? "PROLOG · PORTOFOLIO DIGITAL ATEN"
            : "PROLOGUE · ATEN'S DIGITAL PORTFOLIO"}
        </span>
      </div>

      <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-teal-primary leading-[1.08] max-w-4xl mx-auto">
        {lang === "id" ? (
          <>
            Setiap karya berawal dari rasa ingin tahu —{" "}
            <span className="text-teal-secondary">
              lalu tumbuh lewat membangun, menguji, dan memperbaiki.
            </span>
          </>
        ) : (
          <>
            Every creation starts with curiosity —{" "}
            <span className="text-teal-secondary">
              and grows by building, testing, and refining.
            </span>
          </>
        )}
      </h2>

      <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
        {lang === "id" ? (
          <>
            Selamat datang di ruang portofolio Aten: catatan perjalanan mahasiswa{" "}
            <strong className="font-bold text-teal-primary">
              STIKOM Yos Sudarso Purwokerto
            </strong>{" "}
            merancang platform web, aplikasi mobile Flutter, evaluasi UI/UX,
            ruang kerja AI, hingga dunia edukasi 3D.
          </>
        ) : (
          <>
            Welcome to Aten&apos;s portfolio: an interactive journey from{" "}
            <strong className="font-bold text-teal-primary">
              STIKOM Yos Sudarso Purwokerto
            </strong>{" "}
            across web platforms, Flutter mobile apps, UI/UX evaluation, AI
            workspaces, and 3D worlds.
          </>
        )}
      </p>

      {/* Three Claymorphism Chapter Preview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left pt-2">
        <div className="prologue-card-item clay-card p-5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-teal-secondary font-bold">
            {lang === "id" ? "01 / IDENTITAS" : "01 / IDENTITY"}
          </span>
          <h3 className="text-base font-bold text-teal-primary mt-1.5">
            {lang === "id"
              ? "Sistem Informasi & Desain"
              : "Information Systems & Craft"}
          </h3>
          <p className="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">
            {lang === "id"
              ? "Menjembatani struktur logika sistem dengan antarmuka yang bersih, lembut, dan mudah dipahami."
              : "Bridging structured system workflows with clean, tactile, human-friendly interfaces."}
          </p>
        </div>

        <div className="prologue-card-item clay-mint rounded-[26px] p-5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-teal-secondary font-bold">
            {lang === "id" ? "02 / EKSPLORASI" : "02 / EXPLORATION"}
          </span>
          <h3 className="text-base font-bold text-teal-primary mt-1.5">
            {lang === "id" ? "13 Karya di 7 Bidang" : "13 Works Across 7 Domains"}
          </h3>
          <p className="text-xs sm:text-sm text-teal-primary/80 mt-1.5 leading-relaxed">
            {lang === "id"
              ? "Meliputi Web, Mobile, AI, EdTech, 3D Interaktif, Sistem Bisnis, serta Data & Evaluasi UX."
              : "Spanning Web, Mobile, AI, EdTech, Interactive 3D, Business Systems, and Data & UX."}
          </p>
        </div>

        <button
          type="button"
          onClick={onSelectFeaturedProject}
          className="prologue-card-item clay-lime clay-card-interactive p-5 text-left group"
        >
          <span className="font-mono text-[11px] uppercase tracking-wider text-teal-primary font-bold flex items-center justify-between">
            <span>
              {lang === "id" ? "03 / KARYA UNGGULAN" : "03 / FEATURED WORK"}
            </span>
            <span className="underline">
              {lang === "id" ? "Lihat →" : "Inspect →"}
            </span>
          </span>
          <h3 className="text-base font-bold text-teal-primary mt-1.5 group-hover:text-teal-secondary transition-colors">
            NexoraLand (NEXORA: Smart Island)
          </h3>
          <p className="text-xs sm:text-sm text-teal-primary/80 mt-1.5 leading-relaxed">
            {lang === "id"
              ? "Game edukasi 3D berbasis web dengan 8 bioma pulau & kontroler smartphone real-time."
              : "Web-based 3D educational game with 8 island biomes & real-time smartphone controller."}
          </p>
        </button>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onContinueAbout}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full clay-btn-teal text-xs sm:text-sm font-semibold"
        >
          <span>
            {lang === "id"
              ? "Lanjut ke Bab 02 · Tentang Aten"
              : "Continue to Chapter 02 · About Aten"}
          </span>
          <ArrowDown className="w-4 h-4 text-mint-soft" />
        </button>
      </div>
    </div>
  );
}
