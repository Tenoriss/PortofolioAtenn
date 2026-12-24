"use client";

import React from "react";
import { PROFILE_DATA } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import {
  ArrowUp,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  QrCode,
} from "lucide-react";

export function ContactAndFooter() {
  const { scrollTo } = useSmoothScroll();
  const { lang, t } = useLanguage();

  return (
    <section
      id="contact"
      className="relative pt-20 sm:pt-32 pb-28 sm:pb-24 px-3.5 sm:px-6 lg:px-10 bg-surface border-t border-line"
    >
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Main Contact Clay Card */}
        <div className="clay-mint rounded-[26px] sm:rounded-[36px] p-5 sm:p-10 lg:p-12 bg-blueprint-grid-dense">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Callout */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-teal-secondary font-bold">
                <span className="px-2.5 py-0.5 rounded-full clay-card text-teal-primary">
                  {lang === "id" ? "BAB 07" : "CHAPTER 07"}
                </span>
                <span>
                  {lang === "id"
                    ? "KONTAK & JEJARING PORTOFOLIO"
                    : "CONNECT & COLLABORATE"}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-teal-primary leading-[1.08]">
                {lang === "id"
                  ? "Mari terhubung, berdiskusi ide, dan berkolaborasi."
                  : "Let's build, learn, and explore new ideas together."}
              </h2>

              <p className="text-sm sm:text-base text-teal-primary/80 leading-relaxed max-w-xl">
                {lang === "id"
                  ? "Terbuka untuk kolaborasi proyek kampus, diskusi rekayasa perangkat lunak, studi desain UI/UX, maupun eksperimen web interaktif."
                  : "Open to student collaborations, software development discussions, UI/UX design feedback, and creative web experiments."}
              </p>

              {/* Verified & Editable Clay Social Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {/* GitHub (Verified) */}
                <a
                  href={PROFILE_DATA.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 rounded-2xl clay-card-interactive"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl clay-mint flex items-center justify-center text-teal-primary">
                      <Github className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase text-muted font-semibold">
                        {PROFILE_DATA.socials.github.label}
                      </p>
                      <p className="text-sm font-bold text-teal-primary">
                        {PROFILE_DATA.socials.github.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted group-hover:text-teal-primary" />
                </a>

                {/* Instagram (Verified) */}
                <a
                  href={PROFILE_DATA.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 rounded-2xl clay-card-interactive"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl clay-lime flex items-center justify-center text-teal-primary">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase text-muted font-semibold">
                        {PROFILE_DATA.socials.instagram.label}
                      </p>
                      <p className="text-sm font-bold text-teal-primary">
                        {PROFILE_DATA.socials.instagram.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted group-hover:text-teal-primary" />
                </a>

                {/* Email (Verified) */}
                <a
                  href={PROFILE_DATA.socials.email.url}
                  className="group flex items-center justify-between p-4 rounded-2xl clay-card-interactive"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl clay-mint flex items-center justify-center text-teal-primary shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase text-muted font-semibold">
                        {PROFILE_DATA.socials.email.label}
                      </p>
                      <p className="text-sm font-bold text-teal-primary truncate">
                        {PROFILE_DATA.socials.email.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted group-hover:text-teal-primary shrink-0" />
                </a>

                {/* LinkedIn (Verified) */}
                <a
                  href={PROFILE_DATA.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 rounded-2xl clay-card-interactive"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl clay-lime flex items-center justify-center text-teal-primary shrink-0">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase text-muted font-semibold">
                        {PROFILE_DATA.socials.linkedin.label}
                      </p>
                      <p className="text-sm font-bold text-teal-primary truncate">
                        {PROFILE_DATA.socials.linkedin.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted group-hover:text-teal-primary shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Blueprint QR Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-xs clay-panel p-6 text-center space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full clay-mint font-mono text-[10px] font-bold uppercase tracking-wider text-teal-primary">
                  <QrCode className="w-3.5 h-3.5 text-teal-secondary" />
                  <span>
                    {lang === "id" ? "Pindai untuk Terhubung" : "Scan to Connect"}
                  </span>
                </div>

                <div className="w-44 h-44 mx-auto rounded-2xl bg-white border border-line p-2.5 shadow-sm flex items-center justify-center">
                  <img
                    src={PROFILE_DATA.instagramQrUrl}
                    alt={`Instagram QR code for ${PROFILE_DATA.socials.instagram.handle}`}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-bold text-teal-primary">
                    {PROFILE_DATA.socials.instagram.handle}
                  </p>
                  <p className="text-xs text-muted">
                    {lang === "id"
                      ? "Pindai QR atau buka profil Instagram langsung"
                      : "Scan QR or visit Instagram profile directly"}
                  </p>
                </div>

                <a
                  href={PROFILE_DATA.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-full clay-btn-teal text-xs font-semibold"
                >
                  <span>
                    {lang === "id" ? "Buka Instagram" : "Open Instagram"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-mint-soft" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Signature */}
        <footer className="pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full clay-btn-teal text-mint-soft font-mono text-xs font-bold flex items-center justify-center">
              A.
            </span>
            <div>
              <p className="font-bold text-teal-primary">
                {PROFILE_DATA.name} ·{" "}
                {lang === "id"
                  ? "Portofolio Developer Pribadi"
                  : "Personal Developer Portfolio"}
              </p>
              <p className="text-[11px] text-muted">
                “{PROFILE_DATA.personalStatement}”
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-wider font-semibold">
              {PROFILE_DATA.education.location}
            </span>
            <button
              type="button"
              onClick={() => scrollTo("#hero", 0)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full clay-card-interactive font-semibold text-teal-primary"
            >
              <span>{lang === "id" ? "Kembali ke Atas" : "Back to Top"}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
