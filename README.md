# Aten — Personal Developer Portfolio (Digital Storybook Edition)

A personal developer portfolio crafted for **Aten** (`@Tenoriss`), Information Systems student at **STIKOM Yos Sudarso Purwokerto**, combining the clean light-mode visual identity of Aten's portfolio blueprint with an editorial, chapter-driven storytelling experience inspired by *Shopify Editions Winter '26*.

## Highlights

- **Signature Opening Radial Light Reveal**: Scroll-triggered GSAP + `ScrollTrigger` pinned opening sequence that expands a soft white, mint, and teal radial light from the center of the viewport to unveil the Digital Storybook prologue before releasing into smooth scrolling.
- **Bilingual (`ID` / `EN`) Instant Toggle**: Full Bahasa Indonesia and English language switcher persisted in `localStorage`, translating UI controls, profile bio, categories, Tinki mascot tips, and all 13 project case studies.
- **Lightweight Claymorphism Visual System**: Pure CSS 3D clay surfaces (`.clay-panel`, `.clay-card`, `.clay-mint`, `.clay-lime`, `.clay-well`, `.clay-btn-teal`) paired with GPU-only transitions (`transform`, `opacity`, `clip-path`) for smooth 60fps performance across devices.
- **Tinki — Interactive Clay Guide Mascot**: Custom inline Clay 3D SVG mascot (`~2 KB`) providing chapter-aware guidance with explicit **Hide Tinki / Show Tinki** controls.
- **7-Chapter Digital Storybook Architecture**:
  1. **Hero / Introduction** (`#hero`) — Personal pixel avatar, badges, roles, personal statement, GitHub (`@Tenoriss`), LinkedIn (`fredsa-stanlye`), Instagram (`@atennnnnnanakbaik`), Email (`fstanlye@gmail.com`), and IG QR card.
  2. **About Aten** (`#about`) — Educational background at STIKOM Yos Sudarso Purwokerto, developer philosophy (*Build, Break, Fix & Grow*), and 7 focus areas.
  3. **Tech Stack** (`#stack`) — Filterable toolkit covering JavaScript, TypeScript, Python, React, Flutter, FastAPI, Tailwind CSS, and Figma.
  4. **Project Explorer** (`#projects`) — Switch seamlessly between **7 Curated Category Chapters** (Web Development, Mobile Development, AI Development, Education Technology, Interactive Technology, Business Systems, Data & UX) with bespoke editorial layouts and the **01–13 Blueprint Index** with instant search.
  5. **Project Detail Modal** — Interactive case-study reader showcasing each project's real screenshot, overview, problem/solution framing, main features, tech stack, process steps, and next/previous project navigation.
  6. **Experiments & Creative Explorations** (`#experiments`) — Includes an interactive **8-Biome Mobile Controller Simulator** inspired by *NEXORA: Smart Island* plus documented lab concepts.
  7. **Learning Journey & Contact** (`#journey`, `#contact`) — Academic-to-engineering growth timeline, active Email/LinkedIn/GitHub/Instagram links, and clean editorial footer.
- **Accessible & Responsive**: Smooth scrolling via `Lenis`, full `prefers-reduced-motion` fallback, keyboard navigation (`Escape` modal support, focus-visible rings), and self-hosted variable typography (`Plus Jakarta Sans`, `Space Grotesk`, `JetBrains Mono`).

## Easy Content Editing

All personal information, social URLs, Email/LinkedIn placeholders, tech stack items, project categories, and the 13 project case studies are centralized in:

- `src/data/portfolioData.ts`

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
