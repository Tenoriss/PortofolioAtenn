/**
 * ATEN — PERSONAL DEVELOPER PORTFOLIO DATA (BILINGUAL ID / EN)
 * ============================================================
 * Complete personal identity, tech stack, 7 curated categories,
 * 14 selected projects with real screenshots, experiments, and learning journey
 * supporting instant Bahasa Indonesia ("id") and English ("en") switching.
 */

export type Locale = "id" | "en";

export interface BilingualText {
  id: string;
  en: string;
}

export function tText(value: BilingualText, lang: Locale): string {
  return value[lang];
}

export interface SocialProfile {
  id: string;
  label: string;
  handle: string;
  url: string;
  isPlaceholder?: boolean;
  note?: BilingualText;
}

export interface ProfileData {
  name: string;
  greeting: BilingualText;
  openingSubtitle: BilingualText;
  badges: [BilingualText, BilingualText];
  roles: BilingualText[];
  personalStatement: string;
  education: {
    role: BilingualText;
    institution: string;
    location: string;
    summary: BilingualText;
  };
  shortBio: BilingualText[];
  philosophy: {
    title: BilingualText;
    quote: string;
    pillars: {
      code: string;
      title: BilingualText;
      description: BilingualText;
    }[];
  };
  interests: {
    id: string;
    label: BilingualText;
    detail: BilingualText;
  }[];
  avatarUrl: string;
  pixelAvatarUrl: string;
  instagramQrUrl: string;
  socials: {
    github: SocialProfile;
    instagram: SocialProfile;
    email: SocialProfile;
    linkedin: SocialProfile;
  };
  exhibitionTagline: BilingualText;
}

export interface TechItem {
  id: string;
  name: string;
  groupKey: "languages" | "frontend" | "backend" | "design";
  groupLabel: BilingualText;
  context: BilingualText;
  tag: BilingualText;
}

export type ProjectCategoryId =
  | "web-development"
  | "mobile-development"
  | "ai-development"
  | "education-technology"
  | "interactive-technology"
  | "business-systems"
  | "data-ux";

export interface CategoryMeta {
  id: ProjectCategoryId;
  chapterCode: string;
  number: string;
  title: BilingualText;
  shortTitle: BilingualText;
  subtitle: BilingualText;
  introduction: BilingualText;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  badgeBg: string;
  layoutVariant:
    | "editorial-trio"
    | "mobile-spotlight"
    | "ai-duet"
    | "edtech-pair"
    | "flagship-island"
    | "systems-grid"
    | "ux-split";
}

export type ImageOrientation = "landscape" | "portrait" | "panoramic";

export interface ProjectEntry {
  id: string;
  indexNumber: string; // "01" .. "14"
  title: string;
  shortTitle?: string;
  aliases?: string[];
  categoryId: ProjectCategoryId;
  categoryLabel: BilingualText;
  summary: BilingualText;
  featured?: boolean;
  liveUrl?: string;
  imageUrl: string;
  imageOrientation: ImageOrientation;
  detail: {
    overview: BilingualText;
    problemStatement: BilingualText;
    proposedSolution: BilingualText;
    mainFeatures: BilingualText[];
    technologies: string[];
    developmentProcess: {
      step: BilingualText;
      description: BilingualText;
    }[];
    roleAndContributions: BilingualText;
    screenshotCaption: BilingualText;
  };
}

export interface ExperimentItem {
  id: string;
  code: string;
  domain: BilingualText;
  domainKey: "game" | "ai" | "ux" | "creative";
  title: BilingualText;
  status: BilingualText;
  summary: BilingualText;
  relatedProject?: string;
}

export interface JourneyItem {
  id: string;
  phase: BilingualText;
  title: BilingualText;
  categoryKey: "Foundation" | "Current Exploration" | "Milestone" | "Future Goal";
  categoryLabel: BilingualText;
  description: BilingualText;
  tags: string[];
}

export const NAV_CHAPTERS = [
  { id: "hero", number: "01", label: { id: "Pembuka", en: "Intro" } },
  { id: "about", number: "02", label: { id: "Profil", en: "Story" } },
  { id: "stack", number: "03", label: { id: "Teknologi", en: "Stack" } },
  { id: "projects", number: "04", label: { id: "Karya", en: "Projects" } },
  { id: "experiments", number: "05", label: { id: "Eksperimen", en: "Lab" } },
  { id: "journey", number: "06", label: { id: "Perjalanan", en: "Journey" } },
  { id: "contact", number: "07", label: { id: "Kontak", en: "Contact" } },
] as const;

export const PROFILE_DATA: ProfileData = {
  name: "Aten",
  greeting: {
    id: "Halo, aku Aten! 👋",
    en: "Hey, I'm Aten! 👋",
  },
  openingSubtitle: {
    id: "Mengubah ide menjadi pengalaman digital yang nyata.",
    en: "Turning ideas into digital experiences.",
  },
  badges: [
    { id: "PROFIL DEVELOPER", en: "DEVELOPER PROFILE" },
    { id: "SLEEPYDEV · @TENORISS", en: "SLEEPYDEV · @TENORISS" },
  ],
  roles: [
    { id: "Mahasiswa Sistem Informasi", en: "Information Systems Student" },
    { id: "Calon Software Engineer", en: "Aspiring Software Engineer" },
    { id: "Antusias AI", en: "AI Enthusiast" },
    { id: "Game Developer", en: "Game Developer" },
  ],
  personalStatement:
    "Building things, breaking things, learning how to fix them.",
  education: {
    role: {
      id: "Mahasiswa Sistem Informasi",
      en: "Information Systems Student",
    },
    institution: "STIKOM Yos Sudarso Purwokerto",
    location: "Purwokerto, Indonesia",
    summary: {
      id: "Menempuh studi Sistem Informasi di STIKOM Yos Sudarso Purwokerto — menghubungkan rekayasa perangkat lunak yang terstruktur, desain antarmuka berpusat pada pengguna, serta pemecahan masalah digital yang aplikatif.",
      en: "Studying Information Systems at STIKOM Yos Sudarso Purwokerto — connecting structured software engineering, human-centered interface design, and practical digital problem-solving.",
    },
  },
  shortBio: [
    {
      id: "Aku Aten, mahasiswa Sistem Informasi di STIKOM Yos Sudarso Purwokerto yang selalu penasaran bagaimana perangkat lunak yang baik dirancang, dibangun, diuji, dan disempurnakan.",
      en: "I'm Aten, an Information Systems student at STIKOM Yos Sudarso Purwokerto with a deep curiosity for how thoughtful software is designed, built, tested, and refined.",
    },
    {
      id: "Mulai dari platform web, aplikasi mobile Flutter, evaluasi UI/UX, ruang kerja AI, hingga dunia edukasi 3D interaktif, setiap proyek kujadikan ruang eksperimen nyata — mengubah konsep menjadi produk digital yang benar-benar nyaman digunakan.",
      en: "Across web platforms, Flutter mobile apps, UI/UX evaluation tools, AI workspaces, and interactive 3D worlds, I treat every project as a hands-on laboratory — turning abstract ideas into tangible digital experiences people can actually use.",
    },
  ],
  philosophy: {
    title: {
      id: "Bangun, Uji, Pahami, Sempurnakan",
      en: "Build, Break, Understand, Refine",
    },
    quote: "Building things, breaking things, learning how to fix them.",
    pillars: [
      {
        code: "01 / BUILD",
        title: {
          id: "Mulai dari prototipe nyata",
          en: "Start with working prototypes",
        },
        description: {
          id: "Menerjemahkan ide ke antarmuka bersih dan alur kerja fungsional agar konsep bisa langsung dirasakan, bukan sekadar dibayangkan.",
          en: "Translate ideas quickly into clean interfaces and working workflows so concepts can be experienced rather than just described.",
        },
      },
      {
        code: "02 / BREAK",
        title: {
          id: "Uji batas & temukan celah",
          en: "Question assumptions & edge cases",
        },
        description: {
          id: "Menguji tata letak, interaksi, dan logika hingga titik lemahnya terlihat — menjadikan bug dan gesekan UX sebagai umpan balik jujur.",
          en: "Push layouts, interactions, and logic until weak points surface — treating bugs and friction as honest feedback.",
        },
      },
      {
        code: "03 / FIX & GROW",
        title: {
          id: "Merangkai sistem yang utuh",
          en: "Learn how systems fit together",
        },
        description: {
          id: "Menyatukan kerapian frontend, ketangguhan struktur data, kejelasan UI/UX, dan teknologi interaktif menjadi satu pengalaman yang padu.",
          en: "Connect frontend craft, backend structure, UI/UX clarity, and interactive technology into cohesive digital products.",
        },
      },
    ],
  },
  interests: [
    {
      id: "web",
      label: { id: "Pengembangan Web", en: "Web Development" },
      detail: {
        id: "Aplikasi web modern, antarmuka responsif, dan platform operasional terstruktur.",
        en: "Modern web applications, responsive interfaces, and structured operational platforms.",
      },
    },
    {
      id: "mobile",
      label: {
        id: "Pengembangan Aplikasi Mobile",
        en: "Mobile Application Development",
      },
      detail: {
        id: "Pengalaman mobile lintas platform dengan Flutter, penyimpanan lokal, dan fitur berbasis lokasi.",
        en: "Cross-platform mobile experiences built with Flutter, local persistence, and location-aware UX.",
      },
    },
    {
      id: "uiux",
      label: { id: "Desain UI/UX", en: "UI/UX Design" },
      detail: {
        id: "Kejelasan antarmuka, audit kualitas situs (UI/UX PULSE), serta perancangan di Figma.",
        en: "Interface clarity, structured website evaluation (UI/UX Pulse), and wireframing in Figma.",
      },
    },
    {
      id: "ai",
      label: { id: "Kecerdasan Buatan (AI)", en: "Artificial Intelligence" },
      detail: {
        id: "Asisten akademik AI, ruang kerja multi-agen, dan sistem presensi pengenalan wajah.",
        en: "AI academic companions, multi-agent workspaces, and intelligent face-recognition attendance.",
      },
    },
    {
      id: "backend",
      label: { id: "Pengembangan Backend", en: "Backend Development" },
      detail: {
        id: "Python, FastAPI, Node.js/Express, database local-first, dan alur logika aplikasi yang andal.",
        en: "Python, FastAPI, Node.js/Express, local-first databases, and reliable application logic.",
      },
    },
    {
      id: "interactive",
      label: { id: "Teknologi Interaktif", en: "Interactive Technology" },
      detail: {
        id: "Kontroler ponsel ke browser secara real-time via Wi-Fi/USB, dunia 3D web, dan pameran interaktif.",
        en: "Real-time Wi-Fi/USB phone-to-web controllers, 3D browser environments, and digital exhibits.",
      },
    },
    {
      id: "gamedev",
      label: { id: "Pengembangan Game", en: "Game Development" },
      detail: {
        id: "Dunia edukasi 3D, mekanik kuis & petualangan coding, serta belajar interaktif lewat bermain.",
        en: "Educational 3D worlds, gamified coding & quiz mechanics, and interactive learning through play.",
      },
    },
  ],
  avatarUrl: "/images/aten-photo.webp",
  pixelAvatarUrl: "/images/aten-avatar.png",
  instagramQrUrl: "/images/ig-qr.png",
  socials: {
    github: {
      id: "github",
      label: "GitHub",
      handle: "@Tenoriss",
      url: "https://github.com/Tenoriss",
      isPlaceholder: false,
    },
    instagram: {
      id: "instagram",
      label: "Instagram",
      handle: "@atennnnnnmautidur",
      url: "https://www.instagram.com/atennnnnnmautidur/",
      isPlaceholder: false,
    },
    email: {
      id: "email",
      label: "Email",
      handle: "fstanlye@gmail.com",
      url: "mailto:fstanlye@gmail.com",
      isPlaceholder: false,
    },
    linkedin: {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/fredsa-stanlye",
      url: "https://www.linkedin.com/in/fredsa-stanlye/",
      isPlaceholder: false,
    },
  },
  exhibitionTagline: {
    id: "DIBUAT DENGAN SEMANGAT EKSPLORASI · BUKU CERITA DIGITAL PORTOFOLIO ATEN",
    en: "CRAFTED WITH A SPIRIT OF EXPLORATION · ATEN'S DIGITAL STORYBOOK PORTFOLIO",
  },
};

export const TECH_STACK_DATA: TechItem[] = [
  {
    id: "javascript",
    name: "JavaScript",
    groupKey: "languages",
    groupLabel: { id: "Bahasa Pemrograman", en: "Languages" },
    context: {
      id: "Logika web interaktif, manipulasi DOM, dan pengalaman aplikasi browser.",
      en: "Interactive web logic, DOM orchestration, and browser experiences.",
    },
    tag: { id: "Inti Web", en: "Core Web" },
  },
  {
    id: "typescript",
    name: "TypeScript",
    groupKey: "languages",
    groupLabel: { id: "Bahasa Pemrograman", en: "Languages" },
    context: {
      id: "Arsitektur frontend bertipe kuat dan kontrak antarkomponen yang rapi.",
      en: "Type-safe frontend architecture and maintainable component contracts.",
    },
    tag: { id: "Typed JS", en: "Typed JS" },
  },
  {
    id: "python",
    name: "Python",
    groupKey: "languages",
    groupLabel: { id: "Bahasa Pemrograman", en: "Languages" },
    context: {
      id: "Pemrograman backend, eksplorasi AI, serta otomasi pengolahan data.",
      en: "Backend scripting, AI explorations, and data/automation workflows.",
    },
    tag: { id: "Backend & AI", en: "Backend & AI" },
  },
  {
    id: "react",
    name: "React",
    groupKey: "frontend",
    groupLabel: { id: "Frontend & Mobile", en: "Frontend & Mobile" },
    context: {
      id: "Antarmuka web berbasis komponen dan pengelolaan state interaktif.",
      en: "Component-driven web interfaces and interactive application state.",
    },
    tag: { id: "UI Library", en: "UI Library" },
  },
  {
    id: "flutter",
    name: "Flutter",
    groupKey: "frontend",
    groupLabel: { id: "Frontend & Mobile", en: "Frontend & Mobile" },
    context: {
      id: "Aplikasi mobile lintas platform (Mamyukk, NIRVAUMKM, KARSA).",
      en: "Cross-platform mobile apps (Mamyukk, NIRVAUMKM, KARSA).",
    },
    tag: { id: "Mobile SDK", en: "Mobile SDK" },
  },
  {
    id: "fastapi",
    name: "FastAPI",
    groupKey: "backend",
    groupLabel: { id: "Backend & Styling", en: "Backend & Styling" },
    context: {
      id: "Layanan REST API Python yang ringan, cepat, dan terstruktur.",
      en: "Lightweight, structured Python REST APIs and backend services.",
    },
    tag: { id: "Python API", en: "Python API" },
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    groupKey: "backend",
    groupLabel: { id: "Backend & Styling", en: "Backend & Styling" },
    context: {
      id: "Sistem desain utility-first, tata letak responsif, dan prototipe presisi.",
      en: "Design-system utility styling, clean grid layouts, and rapid prototyping.",
    },
    tag: { id: "Design System", en: "Design System" },
  },
  {
    id: "figma",
    name: "Figma",
    groupKey: "design",
    groupLabel: { id: "Desain & Alur Kerja", en: "Design & Workflow" },
    context: {
      id: "Wireframing UI/UX, eksplorasi claymorphism, dan perancangan sistem visual.",
      en: "UI/UX wireframing, claymorphism exploration, and visual layout design.",
    },
    tag: { id: "UI/UX Design", en: "UI/UX Design" },
  },
];

export const PROJECT_CATEGORIES: CategoryMeta[] = [
  {
    id: "web-development",
    chapterCode: "BAB 04.1",
    number: "01",
    title: { id: "Pengembangan Web", en: "Web Development" },
    shortTitle: { id: "Web Dev", en: "Web Dev" },
    subtitle: {
      id: "Platform terstruktur untuk manajemen toko, kuis kampus interaktif, dan presensi kelas.",
      en: "Structured platforms for store management, interactive campus games, and class attendance.",
    },
    introduction: {
      id: "Aplikasi web untuk kebutuhan nyata sehari-hari — mulai dari manajemen kasir & pembukuan toko Kios Mama, kuis balapan interaktif Scoody, hingga portal kehadiran mahasiswa SI B.",
      en: "Web applications built for real daily workflows — from local-first store POS & financial management in Kios Mama, interactive learning quizzes in Scoody, to class attendance & lecture material tracking.",
    },
    accentBg: "#EAF7F2",
    accentBorder: "#C5E7DC",
    accentText: "#073D45",
    badgeBg: "#DFF5EA",
    layoutVariant: "editorial-trio",
  },
  {
    id: "mobile-development",
    chapterCode: "BAB 04.2",
    number: "02",
    title: { id: "Pengembangan Mobile", en: "Mobile Development" },
    shortTitle: { id: "Mobile", en: "Mobile" },
    subtitle: {
      id: "Eksplorasi kuliner berbasis lokasi yang akrab dengan keseharian mahasiswa Purwokerto.",
      en: "Location-aware culinary discovery tailored for student life in Purwokerto.",
    },
    introduction: {
      id: "Dibangun dengan Flutter & Dart bergaya claymorphism hangat — membantu mahasiswa dan anak kos menemukan warung terdekat, peta kuliner, serta rekomendasi hemat 'Mode Tanggal Tua'.",
      en: "Built with Flutter & Dart in a warm claymorphism visual style — helping students and boarding-house youth discover nearby affordable warungs, maps, and 'Mode Tanggal Tua' picks.",
    },
    accentBg: "#EEF7E3",
    accentBorder: "#D2E8B8",
    accentText: "#073D45",
    badgeBg: "#E9F6D9",
    layoutVariant: "mobile-spotlight",
  },
  {
    id: "ai-development",
    chapterCode: "BAB 04.3",
    number: "03",
    title: { id: "Pengembangan AI", en: "AI Development" },
    shortTitle: { id: "Lab AI", en: "AI Lab" },
    subtitle: {
      id: "Pendamping akademik AI personal dan ruang kerja kolaborasi multi-agen cerdas.",
      en: "Personal academic AI companions and multi-agent reasoning workspaces.",
    },
    introduction: {
      id: "Mengeksplorasi antarmuka kecerdasan buatan melalui AxonAI (pendamping tugas kuliah & dokumen akademik) serta synapseAI STUDIO (platform multi-agen dengan alur penalaran terstruktur).",
      en: "Exploring intelligent workspaces through AxonAI (personal academic productivity & assignment-to-project companion) and SynapseAI Studio (specialized multi-agent reasoning platform).",
    },
    accentBg: "#E6F4F5",
    accentBorder: "#C2E2E4",
    accentText: "#073D45",
    badgeBg: "#DFF5EA",
    layoutVariant: "ai-duet",
  },
  {
    id: "education-technology",
    chapterCode: "BAB 04.4",
    number: "04",
    title: { id: "Teknologi Pendidikan", en: "Education Technology" },
    shortTitle: { id: "EdTech", en: "EdTech" },
    subtitle: {
      id: "Sahabat belajar interaktif untuk siswa sekolah dasar dan petualang coding cilik.",
      en: "Interactive learning companions for elementary school students and young coders.",
    },
    introduction: {
      id: "Menghadirkan aplikasi pembelajaran ramah anak melalui KARSA untuk SD Karitas Purwokerto (mendukung 5 peran sekolah) serta petualangan belajar pemrograman berlevel XP di Code Quest Kids.",
      en: "Approachable educational platforms combining KARSA for SD Karitas Purwokerto (serving students, teachers, parents, and operators) with gamified coding quests in Code Quest Kids.",
    },
    accentBg: "#EFF8E6",
    accentBorder: "#D4E9BF",
    accentText: "#073D45",
    badgeBg: "#E9F6D9",
    layoutVariant: "edtech-pair",
  },
  {
    id: "interactive-technology",
    chapterCode: "BAB 04.5",
    number: "05",
    title: { id: "Teknologi Interaktif", en: "Interactive Technology" },
    shortTitle: { id: "3D Interaktif", en: "Interactive 3D" },
    subtitle: {
      id: "Dari petualangan pulau 3D hingga komik interaktif satir tentang target 80.000 — langsung bisa dimainkan di browser.",
      en: "From 3D island adventures to a satirical interactive comic about the 80,000 target — playable right in the browser.",
    },
    introduction: {
      id: "NexoraLand (NEXORA: Smart Island) menghadirkan petualangan edukasi 3D berisikan delapan bioma pulau untuk pameran kampus, yang dikendalikan langsung dari layar ponsel pemain. Ditemani TENGGAT 80K (LAPORAN SELESAI*), komik interaktif satir 8 adegan oleh TheMaestro@Atenn tentang staf baru yang harus membuat angka 80.000 terlihat rampung — dengan satu stempel.",
      en: "NexoraLand (NEXORA: Smart Island) brings an exhibition-grade 3D educational archipelago of eight distinct biomes to the browser, controlled live from a player's smartphone. Alongside it stands TENGGAT 80K (LAPORAN SELESAI*), a satirical 8-scene interactive comic by TheMaestro@Atenn about a new staffer who must make the 80,000 figure look complete — with a single stamp.",
    },
    accentBg: "#E3F5EB",
    accentBorder: "#B6E2CA",
    accentText: "#073D45",
    badgeBg: "#DFF5EA",
    layoutVariant: "flagship-island",
  },
  {
    id: "business-systems",
    chapterCode: "BAB 04.6",
    number: "06",
    title: { id: "Sistem Bisnis", en: "Business Systems" },
    shortTitle: { id: "Bisnis", en: "Business" },
    subtitle: {
      id: "Portal agribisnis berkelanjutan serta aplikasi kasir & analitik UMKM terpadu.",
      en: "Sustainable agribusiness portals and integrated MSME cashier & insight ecosystems.",
    },
    introduction: {
      id: "Solusi operasional yang menghubungkan petani dengan harga komoditas & kalender tanam di Agrinusa, bersama NIRVAUMKM yang menyatukan produk, Kasir POS, pesanan, dan NIRVA AI.",
      en: "Operational platforms connecting Indonesian farmers with commodity prices and planting calendars in Agrinusa, alongside NIRVAUMKM's unified MSME dashboard, POS cashier, and AI business insights.",
    },
    accentBg: "#ECF5F3",
    accentBorder: "#CBE0DC",
    accentText: "#073D45",
    badgeBg: "#DFF5EA",
    layoutVariant: "systems-grid",
  },
  {
    id: "data-ux",
    chapterCode: "BAB 04.7",
    number: "07",
    title: { id: "Data & UX", en: "Data & UX" },
    shortTitle: { id: "Data & UX", en: "Data & UX" },
    subtitle: {
      id: "Presensi sekolah berbasis pengenalan wajah AI dan platform evaluasi kualitas UI/UX.",
      en: "AI facial-recognition school attendance and structured website UI/UX auditing.",
    },
    introduction: {
      id: "Memadukan deteksi kehadiran wajah otomatis di FaceSmartAttendance dengan UI/UX PULSE — platform evaluasi situs web terstruktur lengkap dengan skor, bukti visual, dan rekomendasi.",
      en: "Combining real-time AI camera attendance detection in FaceSmartAttendance with UI/UX PULSE — an editorial website evaluation tool delivering usability scores, visual evidence, and actionable recommendations.",
    },
    accentBg: "#EDF6E4",
    accentBorder: "#CFE4BC",
    accentText: "#073D45",
    badgeBg: "#E9F6D9",
    layoutVariant: "ux-split",
  },
];

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    id: "absensi-mahasiswa-informasi-b",
    indexNumber: "01",
    title: "Absensi Mahasiswa Informasi B",
    shortTitle: "SIA — Daftar Kehadiran SI B",
    aliases: ["SIA", "Presensi Inforsa SI B"],
    categoryId: "web-development",
    categoryLabel: { id: "Pengembangan Web", en: "Web Development" },
    summary: {
      id: "Sistem absensi digital pencatatan kehadiran, jadwal kuliah, & materi mahasiswa Sistem Informasi B.",
      en: "Digital class attendance and course material management system for Information Systems Class B.",
    },
    imageUrl: "/images/projects/01-absensi-si-b.webp",
    imageOrientation: "panoramic",
    detail: {
      overview: {
        id: "Absensi Mahasiswa Informasi B (Daftar Kehadiran SI B / SIA) adalah platform web pencatatan kehadiran dan koordinasi perkuliahan untuk kelas Sistem Informasi B. Mengelola jadwal mata kuliah mingguan (seperti Artificial Intelligence, E-Commerce, Cloud Computing, Big Data, dan Pemrograman Web), status kehadiran (Hadir, Izin, Alpha), serta pemisahan materi dan tenggat tugas per mata kuliah.",
        en: "Absensi Mahasiswa Informasi B (Daftar Kehadiran SI B / SIA) is a web-based attendance and course coordination platform built for Information Systems Class B. It organizes weekly course schedules, tracks student attendance statuses (Hadir, Izin, Alpha), and separates lecture materials and deadlines per subject.",
      },
      problemStatement: {
        id: "Pencatatan kehadiran harian dan pembagian materi kuliah untuk banyak mata kuliah sering tercecer di grup pesan maupun catatan manual.",
        en: "Recording daily student attendance and distributing lecture materials across multiple university courses often gets scattered across chat groups and manual sheets.",
      },
      proposedSolution: {
        id: "Membangun portal web terpusat dengan akses multi-peran (Mahasiswa, Dosen, Ketua Kelas) sehingga jadwal, rekap kehadiran, tenggat waktu, dan materi PDF terorganisasi rapi per mata kuliah.",
        en: "Build a centralized, mobile-friendly web portal with multi-role access (Mahasiswa, Dosen, and Ketua Kelas) where attendance statuses, subject schedules, deadlines, and PDF lecture materials stay neatly separated per course.",
      },
      mainFeatures: [
        {
          id: "Pemilih mata kuliah otomatis lengkap dengan badge hari dan jam perkuliahan",
          en: "Per-course schedule selector with day and lecture time badges",
        },
        {
          id: "Tabel daftar mahasiswa SI B interaktif dengan status Hadir, Izin, dan Alpha",
          en: "Interactive student roster recording Hadir, Izin, and Alpha statuses",
        },
        {
          id: "Sistem masuk berbasis peran untuk Mahasiswa, Dosen, dan Ketua Kelas",
          en: "Role-based login flow for Mahasiswa, Dosen, and Ketua Kelas",
        },
        {
          id: "Panel materi kuliah & tenggat waktu per mata kuliah dengan mode Gelap/Terang",
          en: "Per-subject lecture material upload & deadline tracking with Dark/Light mode toggle",
        },
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "PWA Manifest"],
      developmentProcess: [
        {
          step: { id: "01 · Pemetaan Kebutuhan Kelas", en: "01 · Class Workflow Mapping" },
          description: {
            id: "Menyusun daftar NIM mahasiswa SI B beserta jadwal kuliah mingguan secara akurat.",
            en: "Structured the exact roster, NIM list, and weekly course schedule of Information Systems Class B.",
          },
        },
        {
          step: { id: "02 · Pemisahan Data per Matkul", en: "02 · Multi-Role & Subject Separation" },
          description: {
            id: "Memisahkan rekap presensi, deadline, dan unggahan materi berdasarkan mata kuliah dan peran pengguna.",
            en: "Separated attendance logs, deadlines, and uploaded materials cleanly by subject and user role.",
          },
        },
        {
          step: { id: "03 · Responsivitas & Tema", en: "03 · Responsive & Theme Polish" },
          description: {
            id: "Menyesuaikan tabel dan kontrol agar nyaman diakses lewat ponsel di ruang kelas.",
            en: "Added light/dark theme switching and responsive mobile table controls for quick classroom check-ins.",
          },
        },
      ],
      roleAndContributions: {
        id: "Web Developer — Perancangan antarmuka, struktur data kelas, logika multi-peran, dan tata letak responsif.",
        en: "Web Developer — Designed the interface, class roster data flow, multi-role state management, and responsive layout.",
      },
      screenshotCaption: {
        id: "Daftar Kehadiran SI B — Pemilih mata kuliah, informasi jadwal, panel materi dosen, dan status login.",
        en: "Daftar Kehadiran SI B — Course selector, schedule badges, lecture material panel, and role switcher.",
      },
    },
  },
  {
    id: "agrinusa",
    indexNumber: "02",
    title: "Agrinusa",
    shortTitle: "AgriNusa — Pertanian Indonesia",
    categoryId: "business-systems",
    categoryLabel: { id: "Sistem Bisnis", en: "Business Systems" },
    summary: {
      id: "Platform digital agribisnis berkelanjutan yang menghubungkan petani, ahli, harga komoditas, dan kalender tanam.",
      en: "Sustainable Indonesian agriculture platform connecting farmers, experts, commodity prices, and planting calendars.",
    },
    imageUrl: "/images/projects/02-agrinusa.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "Agrinusa ('Growing Indonesia's Agricultural Future Together') adalah platform informasi pertanian dan agribisnis yang dirancang untuk menghubungkan petani, pakar pertanian, serta komunitas demi ekosistem pertanian Indonesia yang berkelanjutan.",
        en: "Agrinusa ('Growing Indonesia's Agricultural Future Together') is a digital agribusiness and agriculture information platform designed to connect Indonesian farmers, agricultural experts, and local communities toward sustainable farming.",
      },
      problemStatement: {
        id: "Pelaku agribisnis dan petani sering harus memeriksa banyak sumber terpisah untuk memantau cuaca daerah, fluktuasi harga komoditas, musim tanam, dan konsultasi ahli.",
        en: "Farmers and agribusiness actors often have to check separate, disconnected sources to monitor regional weather, daily crop commodity prices, planting seasons, and expert consultation.",
      },
      proposedSolution: {
        id: "Menyatukan solusi tanaman, akses konsultasi ahli, pasar pertanian, pelatihan, pantauan cuaca harian, harga komoditas, dan kalender tanam dalam satu portal web yang bersih.",
        en: "Unify crop solutions, expert consultation, agricultural marketplace access, training modules, live weather snapshots, commodity price trends, and planting calendars inside one approachable web portal.",
      },
      mainFeatures: [
        {
          id: "Navigasi terstruktur mencakup Beranda, Peternakan, Pasar, Pelatihan, dan Alat",
          en: "Dedicated navigation across Beranda, Peternakan, Pasar, Pelatihan, and Alat Pertanian",
        },
        {
          id: "Kartu pantauan Cuaca Hari Ini untuk berbagai wilayah Indonesia",
          en: "Real-time regional weather summary widget (Cuaca Hari Ini)",
        },
        {
          id: "Indikator Harga Komoditas pangan & perkebunan (Beras, Kelapa Sawit, Kopi)",
          en: "Live agricultural commodity price tracker (Beras, Kelapa Sawit, Kopi)",
        },
        {
          id: "Kalender Tanam musiman (Padi, Jagung, Kedelai) serta tombol aksi cepat komunitas & ahli",
          en: "Seasonal planting calendar status (Padi, Jagung, Kedelai) & expert community actions",
        },
      ],
      technologies: ["Web Platform", "Responsive UI", "Agribusiness Information System"],
      developmentProcess: [
        {
          step: { id: "01 · Riset Informasi Pertanian", en: "01 · Agribusiness Domain Structure" },
          description: {
            id: "Memetakan tiga informasi harian terpenting bagi petani: cuaca, harga pasar komoditas, dan fase tanam.",
            en: "Identified the most critical daily indicators farmers check: weather, market commodity prices, and planting phases.",
          },
        },
        {
          step: { id: "02 · Komposisi Hero & Widget", en: "02 · Action-Oriented Hero & Cards" },
          description: {
            id: "Memadukan tombol aksi utama ('Solusi untuk Tanaman Saya', 'Hubungi Ahli', 'Bergabung Komunitas') dengan kartu ringkasan data.",
            en: "Paired clear quick actions with scannable live agricultural data cards.",
          },
        },
        {
          step: { id: "03 · Identitas Visual Alami", en: "03 · Natural Visual Identity" },
          description: {
            id: "Menggunakan palet hijau agrikultur dan aksen panen hangat yang tetap kontras dan mudah dibaca.",
            en: "Crafted an earthy green and warm harvest-amber visual hierarchy for high readability across devices.",
          },
        },
      ],
      roleAndContributions: {
        id: "Frontend Developer & UI/UX Designer — Arsitektur informasi, widget dasbor komoditas/cuaca, dan desain visual.",
        en: "Frontend Developer & UI/UX Designer — Information architecture, landing dashboard widgets, and visual design.",
      },
      screenshotCaption: {
        id: "Portal Web AgriNusa — Tampilan utama lengkap dengan widget Cuaca Hari Ini, Harga Komoditas, dan Kalender Tanam.",
        en: "AgriNusa Web Portal — Hero action hub with live weather, commodity prices, and seasonal planting calendar.",
      },
    },
  },
  {
    id: "nirvaumkm",
    indexNumber: "03",
    title: "NIRVAUMKM",
    shortTitle: "NIRVA UMKM",
    categoryId: "business-systems",
    categoryLabel: { id: "Sistem Bisnis", en: "Business Systems" },
    summary: {
      id: "Aplikasi Flutter terpadu untuk UMKM yang menyatukan pengelolaan produk, Kasir (POS), pantauan pesanan, dan insight NIRVA AI.",
      en: "All-in-one Flutter MSME super-app combining digital store management, integrated POS cashier, order tracking, and NIRVA AI insights.",
    },
    imageUrl: "/images/projects/03-nirva-umkm.webp",
    imageOrientation: "portrait",
    detail: {
      overview: {
        id: "NIRVAUMKM adalah aplikasi mobile berbasis Flutter yang dirancang khusus untuk pelaku UMKM Indonesia. Menggabungkan pantauan omzet harian, antrean pesanan, katalog produk, sistem Kasir (Point of Sale / POS) terintegrasi dengan pemindai QR, serta asisten analitik NIRVA AI dalam satu genggaman.",
        en: "NIRVAUMKM is a comprehensive Flutter mobile application tailored for Indonesian MSMEs (UMKM). It brings together daily revenue monitoring, order lifecycle tracking, product management, an integrated Point-of-Sale (Kasir) system with QR scanning, and NIRVA AI business insights in one clean mobile workspace.",
      },
      problemStatement: {
        id: "Pemilik warung dan UMKM sering kerepotan berpindah antara catatan kasir manual, daftar pesanan, dan rekap omzet harian.",
        en: "Local MSME owners frequently juggle separate cashier apps, manual order notes, and spreadsheets just to know their daily revenue and store performance.",
      },
      proposedSolution: {
        id: "Menyatukan seluruh operasional toko — mulai dari Kasir POS, manajemen Produk, pelacakan status pesanan (Baru, Diproses, Selesai), hingga insight bisnis NIRVA AI — ke dalam satu aplikasi mobile yang ringkas.",
        en: "Consolidate the entire store workflow — from POS cashier checkout and QR scanning to order status queues (Baru, Diproses, Selesai) and AI-assisted sales insights — into a single mobile app.",
      },
      mainFeatures: [
        {
          id: "Kartu Omzet Hari Ini real-time lengkap dengan persentase pertumbuhan & jumlah transaksi selesai",
          en: "Real-time daily revenue card (Omzet Hari Ini) with growth comparison & completed transaction count",
        },
        {
          id: "Modul Kasir (POS) & katalog Produk terintegrasi dengan dukungan pemindai kode QR",
          en: "Integrated Point-of-Sale (Kasir) & Product catalog management with QR scanner support",
        },
        {
          id: "Pantauan antrean pesanan langsung pada status Baru, Diproses, dan Selesai",
          en: "Live order pipeline tracking across Baru, Diproses, and Selesai states",
        },
        {
          id: "Fitur NIRVA AI, analitik Insight, serta indikator peringkat toko per kategori usaha",
          en: "NIRVA AI assistant & Insight analytics module with store category ranking",
        },
      ],
      technologies: ["Flutter", "Dart 3", "Material 3", "Mobile Scanner (QR)", "Image Picker"],
      developmentProcess: [
        {
          step: { id: "01 · Integrasi UMKM & Kasir POS", en: "01 · Unified UMKM & POS Architecture" },
          description: {
            id: "Meleburkan sistem kasir POS, katalog produk, dan pencatatan pesanan ke dalam satu alur aplikasi.",
            en: "Merged product catalog, cashier POS checkout, and order tracking into one cohesive mobile flow.",
          },
        },
        {
          step: { id: "02 · Dasbor Ramah Pemilik Usaha", en: "02 · Merchant-First Dashboard" },
          description: {
            id: "Menempatkan metrik omzet harian, status pesanan aktif, dan akses cepat Kasir tepat di layar utama.",
            en: "Designed the home screen around immediate merchant priorities: today's revenue, active orders, and 1-tap POS access.",
          },
        },
        {
          step: { id: "03 · Analitik & NIRVA AI", en: "03 · Smart Insight Integration" },
          description: {
            id: "Menambahkan asisten NIRVA AI dan ringkasan performa agar pelaku UMKM mudah mengambil keputusan.",
            en: "Added NIRVA AI and store performance insights to help small merchants make informed daily decisions.",
          },
        },
      ],
      roleAndContributions: {
        id: "Mobile App Developer & UI Designer — Pengembangan layar Flutter, integrasi Kasir POS, alur pesanan, dan sistem visual Material 3.",
        en: "Mobile App Developer & UI Designer — Built the Flutter screens, POS cashier integration, order flow, and Material 3 visual theme.",
      },
      screenshotCaption: {
        id: "Aplikasi Mobile NIRVA UMKM — Beranda toko menampilkan omzet harian, status pesanan, NIRVA AI, Produk, dan Kasir POS.",
        en: "NIRVA UMKM Mobile App — Merchant dashboard featuring daily revenue, order statuses, NIRVA AI, Produk, and integrated Kasir POS.",
      },
    },
  },
  {
    id: "facesmart-attendance",
    indexNumber: "04",
    title: "FaceSmartAttendance",
    shortTitle: "SAIS — Smart School AI Attendance",
    categoryId: "data-ux",
    categoryLabel: { id: "Data & UX", en: "Data & UX" },
    summary: {
      id: "Sistem absensi sekolah modern berbasis AI Face Recognition yang otomatis, akurat, dan real-time untuk 4 peran pengguna.",
      en: "Modern AI-powered school attendance platform using real-time facial recognition and multi-role dashboards.",
    },
    imageUrl: "/images/projects/04-facesmart-attendance.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "FaceSmartAttendance (SAIS — Smart School AI Attendance System) adalah platform absensi sekolah modern berbasis kecerdasan buatan (AI Face Recognition) yang dirancang untuk membuat proses pencatatan kehadiran siswa berlangsung otomatis, akurat, dan real-time.",
        en: "FaceSmartAttendance (SAIS — Smart School AI Attendance System) is a modern school attendance platform powered by Artificial Intelligence facial recognition, designed to make daily student attendance automatic, accurate, and real-time.",
      },
      problemStatement: {
        id: "Presensi manual di pagi hari memakan waktu belajar dan menyulitkan pemantauan kehadiran sekolah secara real-time.",
        en: "Manual roll calls and paper attendance sheets slow down morning class routines and make real-time school-wide presence monitoring difficult.",
      },
      proposedSolution: {
        id: "Menghadirkan pemindai pengenalan wajah berbasis AI dengan indikator tingkat keyakinan (confidence), pencatatan jam otomatis, serta akses terpisah untuk 4 peran pengguna sekolah.",
        en: "Provide an AI face-recognition check-in interface with live detection confidence feedback, instant timestamp logging, and dedicated access across 4 school user roles.",
      },
      mainFeatures: [
        {
          id: "Pemindai deteksi wajah AI real-time lengkap dengan persentase akurasi & confidence score",
          en: "Real-time AI facial detection scanner with live confidence score readout",
        },
        {
          id: "Verifikasi kehadiran otomatis lengkap dengan penanda waktu (WIB) dan rekap hadir harian",
          en: "Automatic timestamped attendance verification & daily presence counter",
        },
        {
          id: "Dukungan ekosistem 4 peran pengguna sekolah (Admin, Guru, Siswa, dan Orang Tua)",
          en: "Multi-role school ecosystem supporting 4 distinct user roles (Admin, Guru, Siswa, Parent)",
        },
        {
          id: "Antarmuka bersih dengan indikator statistik akurasi AI dan rasio kehadiran kelas",
          en: "Clean dashboard overview displaying live accuracy and attendance ratios",
        },
      ],
      technologies: ["AI Face Recognition", "Web Platform", "Multi-Role System", "Modern UI"],
      developmentProcess: [
        {
          step: { id: "01 · Desain Alur Pemindaian Wajah", en: "01 · Vision Check-In UX" },
          description: {
            id: "Merancang bingkai pemindaian kamera dengan umpan balik instan 'Wajah Terdeteksi' dan skor akurasi.",
            en: "Designed a clear visual scanner frame with immediate 'Wajah Terdeteksi' and confidence feedback.",
          },
        },
        {
          step: { id: "02 · Struktur 4 Peran Sekolah", en: "02 · Multi-Role School Structure" },
          description: {
            id: "Menyesuaikan tampilan informasi kehadiran bagi Admin, Guru, Siswa, dan Orang Tua.",
            en: "Structured attendance visibility across administrators, teachers, students, and parents.",
          },
        },
        {
          step: { id: "03 · Visualisasi Statistik Real-Time", en: "03 · Real-Time Presence Summary" },
          description: {
            id: "Menampilkan jumlah kehadiran harian dan tingkat akurasi AI secara ringkas dan mudah dipahami.",
            en: "Surfaced daily attendance counts and verification timestamps cleanly without visual clutter.",
          },
        },
      ],
      roleAndContributions: {
        id: "Developer & UI/UX Designer — Perancangan konsep sistem, antarmuka verifikasi wajah, dan tata letak multi-peran.",
        en: "Developer & Designer — System concept, facial verification interface flow, and multi-role attendance layout.",
      },
      screenshotCaption: {
        id: "FaceSmartAttendance (SAIS) — Pemindai AI Face Recognition dengan indikator confidence 98.4% dan rekap kehadiran harian.",
        en: "FaceSmartAttendance (SAIS) — AI face detection scanner with confidence indicator and real-time school attendance tracking.",
      },
    },
  },
  {
    id: "ui-ux-pulse",
    indexNumber: "05",
    title: "UI/UX PULSE",
    shortTitle: "UIUXPulse",
    aliases: ["Web Evaluasi Design UI/UX"],
    categoryId: "data-ux",
    categoryLabel: { id: "Data & UX", en: "Data & UX" },
    summary: {
      id: "Platform evaluasi kualitas antarmuka situs web terstruktur dengan skor kegunaan, bukti visual, dan rekomendasi.",
      en: "Structured website UI/UX evaluation platform delivering calm usability scores, visual evidence, and actionable recommendations.",
    },
    imageUrl: "/images/projects/05-uiux-pulse.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "UI/UX PULSE adalah platform evaluasi antarmuka dan pengalaman pengguna (UI/UX) situs web dwibahasa (ID/EN) bergaya editorial. Pengguna mengirimkan URL dan memilih halaman penting untuk menerima pembacaan terstruktur atas kegunaan, hierarki visual, dan kualitas detail — lengkap dengan bukti visual, 6 kategori penilaian, serta ekspor laporan PDF tanpa mengubah situs asli.",
        en: "UI/UX PULSE (UIUXPulse) is a bilingual (ID/EN) website UI/UX evaluation platform crafted with editorial precision. Users submit a URL and select key pages to receive a structured reading of usability, visual hierarchy, and interface craft — complete with visual evidence, six-category scoring criteria, and client-side PDF report export.",
      },
      problemStatement: {
        id: "Evaluasi desain web sering kali terlalu subjektif tanpa standar jelas, atau justru berupa laporan teknis mentah yang membingungkan.",
        en: "Design reviews often swing between vague personal opinions and overwhelming automated audit dumps that lack clear hierarchy or actionable guidance.",
      },
      proposedSolution: {
        id: "Menyediakan alur evaluasi terstruktur dalam enam kategori kriteria UX lengkap dengan temuan, bukti visual, maskot pemandu ('Pip'), dan pratinjau dokumen laporan siap cetak.",
        en: "Deliver an intentional, editorial evaluation workflow across six structured UX criteria with clear findings, visual proof, a bilingual floating guide mascot (Pip), and printable report documents.",
      },
      mainFeatures: [
        {
          id: "Kerangka evaluasi 6 kategori mencakup kegunaan, hierarki visual, tipografi, dan aksesibilitas",
          en: "Six-category UI/UX evaluation framework covering usability, hierarchy, typography, and accessibility",
        },
        {
          id: "Dokumen laporan terstruktur berisi skor, bukti visual, dan rekomendasi perbaikan mandiri",
          en: "Structured report view with scores, visual evidence callouts, and prioritized recommendations",
        },
        {
          id: "Arsitektur dwibahasa penuh (Indonesia & Inggris) dengan tipografi editorial berkarakter",
          en: "Full Indonesian & English (i18n) localization with custom editorial typography",
        },
        {
          id: "Ekspor laporan PDF langsung di sisi klien (jsPDF) serta pemandu halaman interaktif 'Pip'",
          en: "Client-side PDF report generation (jsPDF) and interactive floating page guide ('Pip')",
        },
      ],
      technologies: [
        "React 19",
        "TypeScript",
        "Vite 8",
        "Tailwind CSS v4",
        "React Router 7",
        "jsPDF",
      ],
      developmentProcess: [
        {
          step: { id: "01 · Kontrak Sistem Desain", en: "01 · Design System Contract" },
          description: {
            id: "Menyusun aturan komponen, aksesibilitas keyboard, dan token tipografi (Fraunces, Bricolage Grotesque, Plus Jakarta Sans).",
            en: "Authored strict component, keyboard accessibility, and editorial typography tokens.",
          },
        },
        {
          step: { id: "02 · Arsitektur Kriteria & Laporan", en: "02 · Evaluation & Report Architecture" },
          description: {
            id: "Membangun halaman metodologi publik, alur dasbor evaluasi, dan tampilan laporan bergaya kertas.",
            en: "Built public methodology pages, dashboard flows, and paper-style evaluation report views.",
          },
        },
        {
          step: { id: "03 · Lokalisasi ID/EN & Pengujian", en: "03 · Bilingual UX & Verification" },
          description: {
            id: "Mengimplementasikan kamus bahasa bertipe kuat, sesi akun demo lokal ber-hash SHA-256, dan pengujian otomatis.",
            en: "Implemented typed EN/ID dictionaries, salted SHA-256 local demo sessions, and frontend test suites.",
          },
        },
      ],
      roleAndContributions: {
        id: "Frontend Architect & UI/UX Designer — Perancangan design system, arsitektur dwibahasa, tampilan laporan evaluasi, dan identitas visual.",
        en: "Frontend Architect & UI/UX Designer — Design system, bilingual content architecture, evaluation report UI, and custom visual identity.",
      },
      screenshotCaption: {
        id: "UI/UX PULSE — Halaman utama editorial ('Evaluasi Situs Web dengan niat') dengan avatar Aten, pengalih bahasa ID, dan maskot Pip.",
        en: "UI/UX PULSE — Editorial landing experience ('Evaluasi Situs Web dengan niat') featuring Aten's pixel badge, language switcher, and Pip guide.",
      },
    },
  },
  {
    id: "mamyukk",
    indexNumber: "06",
    title: "Mamyukk",
    shortTitle: "Mamyukk 🍜",
    categoryId: "mobile-development",
    categoryLabel: { id: "Pengembangan Mobile", en: "Mobile Development" },
    summary: {
      id: "Aplikasi mobile rekomendasi kuliner berbasis lokasi bergaya claymorphism untuk mahasiswa & anak kos di Purwokerto.",
      en: "Location-based interactive culinary recommendation app helping students find nearby affordable food spots in Purwokerto.",
    },
    imageUrl: "/images/projects/06-mamyukk.webp",
    imageOrientation: "portrait",
    detail: {
      overview: {
        id: "Mamyukk ('Laper? Mamyukk aja!') adalah aplikasi mobile Flutter untuk membantu mahasiswa, anak kos, dan anak muda di sekitar Purwokerto menemukan warung makan terdekat — lengkap dengan kisaran harga, jarak meter, jam buka, peta interaktif, daftar favorit, serta fitur andalan 'Mode Tanggal Tua'.",
        en: "Mamyukk ('Laper? Mamyukk aja!') is a Flutter mobile application built to help university students, boarding-house youth (anak kos), and young foodies around Purwokerto discover nearby warungs and culinary spots — complete with prices, distance, opening hours, interactive warung maps, favorites, and 'Mode Tanggal Tua'.",
      },
      problemStatement: {
        id: "Mahasiswa dan anak kos sering bingung menentukan tempat makan terdekat yang sesuai selera sekaligus ramah kantong di akhir bulan.",
        en: "Students and anak kos frequently struggle to find nearby meals that match both their current location and end-of-month student budgets.",
      },
      proposedSolution: {
        id: "Merancang aplikasi pencari kuliner bergaya claymorphism yang mengurutkan warung terdekat berdasarkan lokasi, menyaring menu di bawah Rp 10.000, serta menyimpan favorit dan pesanan lokal.",
        en: "Create a warm, claymorphism-inspired mobile food discovery companion featuring distance-sorted recommendations, under-Rp10.000 budget picks, local account sessions, and warung map browsing.",
      },
      mainFeatures: [
        {
          id: "Fitur khusus 'Mode Tanggal Tua' untuk kurasi pilihan makanan enak di bawah Rp 10.000",
          en: "'Mode Tanggal Tua' spotlight curating delicious meals under Rp 10.000",
        },
        {
          id: "Rekomendasi warung 'Di sekitarmu' yang diurutkan dari jarak terdekat lengkap dengan rating & harga",
          en: "Location-aware nearby warung discovery sorted by distance, rating, and price range",
        },
        {
          id: "Akses cepat Peta Warung, kategori populer (Bakso, Mie Ayam, Nasi Goreng), Favoritku, dan Tambah Warung",
          en: "Interactive Peta Warung, category chips (Bakso, Mie Ayam, Nasi Goreng), Favoritku, and Tambah Warung",
        },
        {
          id: "Autentikasi akun lokal (SHA-256 + SharedPreferences), mode tamu, dan draf pesanan makanan",
          en: "Local account authentication (salted SHA-256 + SharedPreferences), guest mode, and food order drafts",
        },
      ],
      technologies: ["Flutter", "Dart 3", "Provider", "SharedPreferences", "Claymorphism UI"],
      developmentProcess: [
        {
          step: { id: "01 · Riset Kebiasaan Mahasiswa", en: "01 · Student & Anak Kos Research" },
          description: {
            id: "Memfokuskan UX pada 3 hal utama yang dicari mahasiswa Purwokerto: harga jelas, jarak dekat, dan menu hemat.",
            en: "Centered the UX around real student habits in Purwokerto: checking price ranges, walking distance, and budget modes first.",
          },
        },
        {
          step: { id: "02 · Visual Claymorphism Hangat", en: "02 · Playful Claymorphism Interface" },
          description: {
            id: "Merancang ilustrasi kuliner 3D lembut, kartu empuk, dan navigasi 5 tab (Home, Jelajah, Peta, Favorit, Profil).",
            en: "Crafted tactile 3D food illustrations, soft warm cards, and thumb-friendly 5-tab navigation.",
          },
        },
        {
          step: { id: "03 · Arsitektur Bersih & 114 Tes", en: "03 · Engineering & Automated Testing" },
          description: {
            id: "Menyiapkan pemisahan model/repository/service yang bersih serta diverifikasi dengan 114 unit & widget test lulus.",
            en: "Structured clean repository/service layers and verified behavior across 114 passing Flutter unit and widget tests.",
          },
        },
      ],
      roleAndContributions: {
        id: "Mobile Developer & UI/UX Designer — Arsitektur Flutter menyeluruh, sistem desain claymorphism, autentikasi lokal, dan pengujian otomatis.",
        en: "Mobile Developer & UI/UX Designer — End-to-end Flutter architecture, claymorphism visual system, local auth/order logic, and widget test suite.",
      },
      screenshotCaption: {
        id: "Aplikasi Mobile Mamyukk — Beranda kuliner Purwokerto dengan Peta Warung, kategori menu, banner Mode Tanggal Tua, dan daftar warung terdekat.",
        en: "Mamyukk Mobile App — Purwokerto student home feed with Peta Warung, food categories, 'Mode Tanggal Tua' banner, and nearby warung cards.",
      },
    },
  },
  {
    id: "axonai",
    indexNumber: "07",
    title: "AxonAI",
    shortTitle: "AxonAI — Academic Companion",
    categoryId: "ai-development",
    categoryLabel: { id: "Pengembangan AI", en: "AI Development" },
    summary: {
      id: "Ruang kerja asisten akademik AI personal untuk menyusun dokumen kuliah, merencanakan proyek dari tugas, dan memantau produktivitas.",
      en: "Personal AI academic companion workspace for university students with document generation, assignment-to-project planning, and daily task tracking.",
    },
    imageUrl: "/images/projects/07-axonai.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "AxonAI ('Your Personal AI Academic Companion') adalah ruang kerja akademik berbasis AI yang membantu mahasiswa merencanakan pekan perkuliahan, menyusun draf dokumen ilmiah (makalah, laporan, proposal), menerjemahkan brief tugas menjadi rencana proyek/kode, serta memantau target belajar harian.",
        en: "AxonAI ('Your Personal AI Academic Companion') is an AI-powered academic workspace designed to help university students plan coursework, draft structured academic documents, convert lecture assignments into actionable code/project plans, and track daily study productivity.",
      },
      problemStatement: {
        id: "Mahasiswa sering berpindah-pindah aplikasi antara chat AI umum, catatan deadline, dan dokumen saat mengerjakan tugas kuliah maupun proyek koding.",
        en: "University students constantly switch between chat prompts, deadline notes, and document editors when turning course assignments into finished reports or software projects.",
      },
      proposedSolution: {
        id: "Menyatukan percakapan akademik (Axon Chat), Document Generator, fitur Assignment-to-Project, penyimpanan aset, dan pengingat tugas harian dalam satu ruang kerja fokus.",
        en: "Unify conversational academic brainstorming (Axon Chat), structured Document Generator, Assignment-to-Project breakdown, asset storage, and deadline tracking inside one calm studio.",
      },
      mainFeatures: [
        {
          id: "Kolom perintah terpadu dengan mode cepat Document, Assignment to Project, dan Ask Axon",
          en: "Unified academic prompt bar with quick modes for Document, Assignment-to-Project, and Ask Axon",
        },
        {
          id: "Modul Document Generator untuk membantu struktur makalah, laporan praktikum, dan proposal",
          en: "Dedicated Document Generator for papers, lab reports, and proposals",
        },
        {
          id: "Alur Assignment-to-Project untuk memecah instruksi tugas kuliah menjadi rencana & struktur kode",
          en: "Assignment-to-Project workflow translating lecture briefs into structured plans and code",
        },
        {
          id: "Ringkasan produktivitas harian, streak belajar, daftar tugas lokal, serta pantauan kuota token",
          en: "Daily productivity summary, study streak tracker, local deadline to-dos, and token usage meter",
        },
      ],
      technologies: ["Web Application", "AI Workspace UX", "Local Task Persistence", "Modern UI"],
      developmentProcess: [
        {
          step: { id: "01 · Pemetaan Alur Belajar", en: "01 · Student Workflow Design" },
          description: {
            id: "Mengidentifikasi tahapan nyata mahasiswa dari menerima soal tugas hingga menjadi dokumen atau repositori proyek.",
            en: "Mapped the exact friction points between receiving a college assignment brief and organizing deliverables.",
          },
        },
        {
          step: { id: "02 · Modul Akademik Terfokus", en: "02 · Modular Academic Tools" },
          description: {
            id: "Menyusun sidebar yang memisahkan Dashboard, Document Generator, Assignment to Project, Axon Chat, dan My Assets.",
            en: "Separated Document Generator, Assignment-to-Project, Axon Chat, and My Assets into clear sidebar modules.",
          },
        },
        {
          step: { id: "03 · Visual Nyaman untuk Fokus", en: "03 · Calm Deep-Focus Aesthetics" },
          description: {
            id: "Menghadirkan nuansa hijau zamrud redup dengan maskot robot pendamping yang ramah untuk sesi belajar malam.",
            en: "Designed a low-glare forest-emerald interface with a friendly 3D companion mascot for late-night study sessions.",
          },
        },
      ],
      roleAndContributions: {
        id: "Product Concept & Frontend/UI Developer — Perancangan konsep produk, tata letak ruang kerja akademik, dan komponen dasbor.",
        en: "Product Concept & Frontend/UI Developer — Workspace layout, academic tool modules, task/token dashboard, and visual identity.",
      },
      screenshotCaption: {
        id: "Ruang Kerja AxonAI — Dasbor asisten akademik lengkap dengan prompt cepat, ringkasan produktivitas, Document Generator, dan Assignment to Project.",
        en: "AxonAI Workspace — Academic companion dashboard featuring prompt studio, daily productivity stats, Document Generator, and Assignment-to-Project cards.",
      },
    },
  },
  {
    id: "synapse-ai-studio",
    indexNumber: "08",
    title: "synapseAI STUDIO",
    shortTitle: "SynapseAI Studio",
    categoryId: "ai-development",
    categoryLabel: { id: "Pengembangan AI", en: "AI Development" },
    summary: {
      id: "Platform ruang kerja multi-agen AI cerdas tempat agen khusus bernalar, merencanakan, mengingat, dan berkolaborasi.",
      en: "Intelligent multi-agent AI workspace where specialized agents reason, plan, remember, and collaborate across complex tasks.",
    },
    imageUrl: "/images/projects/08-synapse-ai-studio.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "synapseAI STUDIO adalah eksplorasi platform ruang kerja AI modern yang menghadirkan tim agen spesialis (Coding, Writing, Research, Study, Business, dan Creative) dengan arsitektur pipeline penalaran bertahap (Planner → Reasoning → Memory → Tools → Reflection), pustaka prompt, serta analitik penggunaan.",
        en: "synapseAI STUDIO is an intelligent multi-agent AI workspace platform built around specialized domain agents (Coding, Writing, Research, Study, Business, and Creative) and a structured reasoning pipeline, complete with prompt libraries, usage analytics, and bilingual ID/EN support.",
      },
      problemStatement: {
        id: "Antarmuka chat AI satu kolom biasa kurang optimal ketika pengguna membutuhkan peran agen spesifik, memori konteks, dan template prompt yang terorganisasi.",
        en: "Generic single-box AI chats make it difficult to switch specialist personas, manage reusable prompt templates, or inspect structured reasoning steps.",
      },
      proposedSolution: {
        id: "Membangun ruang kerja bergaya studio yang menggabungkan agen spesialis, memori kontekstual, pustaka 30+ prompt siap pakai, dan dasbor analitik aktivitas.",
        en: "Create a studio-grade AI platform combining specialized agents, contextual memory, a 30+ curated prompt library, and an analytics dashboard in a cohesive modern web experience.",
      },
      mainFeatures: [
        {
          id: "Ruang kerja Multi-Agent untuk Coding, Study, Research, Writing, Business, dan Creative",
          en: "Multi-agent workspace featuring Coding, Study, Research, Writing, Business, and Creative agents",
        },
        {
          id: "Alur penalaran terstruktur: Planner → Reasoning → Memory → Tools → Reflection",
          en: "Structured agent pipeline architecture: Planner, Reasoning, Memory, Tools, and Reflection",
        },
        {
          id: "Pustaka Prompt terkurasi dengan pencarian, filter kategori, favorit, dan salin satu klik",
          en: "Curated Prompt Library with category filters, search, favorites, and one-click copy",
        },
        {
          id: "Dasbor analitik penggunaan harian serta dukungan dwibahasa Indonesia & Inggris",
          en: "Interactive usage analytics dashboard, multi-provider support, and ID/EN localization",
        },
      ],
      technologies: [
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Convex",
        "Framer Motion",
      ],
      developmentProcess: [
        {
          step: { id: "01 · Arsitektur Multi-Agen", en: "01 · Multi-Agent Experience Architecture" },
          description: {
            id: "Merancang pembagian peran agen spesialis dan alur kerja ruang kolaborasi AI.",
            en: "Defined distinct agent roles, reasoning stages, and workspace navigation patterns.",
          },
        },
        {
          step: { id: "02 · Tipografi Editorial & Studio UI", en: "02 · Editorial Landing & Studio Dashboard" },
          description: {
            id: "Memadukan halaman pembuka ekspresif dengan dasbor percakapan, pustaka prompt, dan grafik aktivitas.",
            en: "Paired an expressive editorial landing experience with functional chat, prompt library, and analytics views.",
          },
        },
        {
          step: { id: "03 · Lokalisasi & Kualitas Kode", en: "03 · Localization & Quality Verification" },
          description: {
            id: "Menyediakan dukungan bahasa Indonesia/Inggris penuh, tema gelap/terang, serta cakupan pengujian komponen.",
            en: "Implemented full Indonesian/English switching, dark/light themes, and automated component test coverage.",
          },
        },
      ],
      roleAndContributions: {
        id: "UI/UX & Frontend AI Workspace Explorer — Desain antarmuka, struktur ruang kerja multi-agen, dan presentasi interaktif.",
        en: "UI/UX & Frontend AI Workspace Explorer — Interface design, multi-agent workspace structure, and interactive web presentation.",
      },
      screenshotCaption: {
        id: "synapseAI STUDIO — Tampilan pembuka editorial ('Berpikir, Rencanakan, Ciptakan bersama AI Agents').",
        en: "synapseAI STUDIO — Editorial hero presentation ('Berpikir, Rencanakan, Ciptakan bersama AI Agents') and workspace gateway.",
      },
    },
  },
  {
    id: "kios-mama",
    indexNumber: "09",
    title: "Kios Mama",
    shortTitle: "Kios Mama — Manajemen Toko",
    categoryId: "web-development",
    categoryLabel: { id: "Pengembangan Web", en: "Web Development" },
    summary: {
      id: "Platform web manajemen operasional toko local-first yang mencakup Kasir (POS), inventori, piutang/hutang, dan laporan keuangan.",
      en: "Local-first web store management platform covering POS cashier, inventory, purchases, payables/receivables, and financial reports.",
    },
    imageUrl: "/images/projects/09-kios-mama.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "Kios Mama adalah sistem manajemen operasional toko modern berbasis web (Next.js, React 19, TypeScript) dengan pendekatan local-first. Dirancang untuk membantu pemilik toko mengelola transaksi Kasir (POS), katalog produk, stok inventori, pembelian supplier, catatan piutang pelanggan, hutang, hingga laporan laba kotor dari satu tempat.",
        en: "Kios Mama is a comprehensive, local-first web store management system built with Next.js, React 19, and TypeScript. It empowers neighborhood store owners to manage daily POS cashier transactions, product catalogs, stock levels, supplier purchases, customer receivables, payables, and financial reports from a single browser workspace.",
      },
      problemStatement: {
        id: "Pengelolaan warung dan toko keluarga sering terkendala stok barang menipis yang tidak terpantau serta catatan piutang/hutang manual yang rawan terselip.",
        en: "Neighborhood shops and family kiosks often lose track of stock minimums, unpaid customer tabs (piutang), and daily gross profit when relying on paper ledgers.",
      },
      proposedSolution: {
        id: "Menghadirkan dasbor web cepat tanpa jeda jaringan yang mengintegrasikan 11 modul operasional toko lengkap dengan pengingat stok minimum dan ringkasan piutang otomatis.",
        en: "Deliver a fast, zero-latency local-first web dashboard that unifies 11 store modules with automated low-stock and receivable alerts.",
      },
      mainFeatures: [
        {
          id: "11 modul operasional lengkap: Beranda, Kasir (POS), Produk, Inventori, Penjualan, Pembelian, Supplier, Pelanggan, Piutang, Hutang, Keuangan & Laporan",
          en: "Complete 11-module store sidebar covering POS, Inventory, Sales, Purchases, Suppliers, Customers, Receivables, Payables, and Finance",
        },
        {
          id: "Panel 'Perlu Perhatian' & 'Ringkasan AI' untuk memantau hutang jatuh tempo dan batas stok minimum",
          en: "Automated 'Perlu Perhatian' & AI Summary cards highlighting overdue receivables or low-stock items",
        },
        {
          id: "Kartu metrik real-time untuk Penjualan Hari Ini, Produk Terjual, Laba Kotor, dan Nilai Persediaan",
          en: "Real-time KPI cards tracking daily sales, items sold, gross profit, and inventory valuation",
        },
        {
          id: "Penyimpanan LocalStorage yang instan dan persisten lengkap dengan pengalih tema Terang/Sistem/Gelap",
          en: "Local-first browser storage architecture with instant Light/System/Dark theme switching",
        },
      ],
      technologies: [
        "Next.js",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Local-First Storage",
      ],
      developmentProcess: [
        {
          step: { id: "01 · Pemodelan Siklus Bisnis Toko", en: "01 · Store Ledger & Inventory Modeling" },
          description: {
            id: "Menghubungkan transaksi Kasir (POS) langsung dengan pemotongan stok inventori dan perhitungan laba.",
            en: "Modeled interconnected store entities so POS sales automatically update inventory counts and financial summaries.",
          },
        },
        {
          step: { id: "02 · Dasbor Operasional Jelas", en: "02 · Operational Dashboard UX" },
          description: {
            id: "Menyusun kartu ringkasan kinerja toko harian agar pemilik langsung memahami kondisi kas dan stok.",
            en: "Designed high-contrast KPI cards and immediate attention alerts so store owners see critical status at a glance.",
          },
        },
        {
          step: { id: "03 · Keandalan Local-First", en: "03 · Local-First Reliability" },
          description: {
            id: "Memastikan seluruh data transaksi tersimpan aman di perangkat tanpa bergantung koneksi internet stabil.",
            en: "Engineered persistent client-side storage and owner authentication for dependable daily counter use.",
          },
        },
      ],
      roleAndContributions: {
        id: "Full-Stack Frontend Developer — Arsitektur aplikasi, antarmuka 11 modul manajemen toko, alur Kasir POS, dan penyimpanan data lokal.",
        en: "Full-Stack Frontend Developer — Architecture, 11-module store management UI, POS workflow, and local-first state persistence.",
      },
      screenshotCaption: {
        id: "Dasbor Kios Mama — Ringkasan kinerja toko harian, navigasi 11 modul termasuk Kasir (POS), peringatan stok, dan Ringkasan AI.",
        en: "Kios Mama Dashboard — Full store operations overview with Kasir (POS), inventory alerts, AI summary, and financial metrics.",
      },
    },
  },
  {
    id: "code-quest-kids",
    indexNumber: "10",
    title: "Code Quest Kids",
    shortTitle: "CodeQuest Kids",
    categoryId: "education-technology",
    categoryLabel: { id: "Teknologi Pendidikan", en: "Education Technology" },
    summary: {
      id: "Platform belajar pemrograman interaktif untuk anak-anak dengan sistem level XP, nyawa, tantangan koding, dan koleksi badge.",
      en: "Gamified interactive coding platform for children featuring coding quizzes, hands-on challenges, XP levels, lives, streaks, and collectible badges.",
    },
    imageUrl: "/images/projects/10-code-quest-kids.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "Code Quest Kids adalah platform edukasi pemrograman interaktif yang mengubah belajar coding menjadi petualangan seru bagi anak-anak. Siswa memilih avatar, mengumpulkan XP untuk naik level, menjaga nyawa (hearts) dan hari streak, mempelajari materi singkat, serta menyelesaikan kuis dan tantangan coding.",
        en: "Code Quest Kids is an interactive educational coding adventure designed for elementary learners. Children create a player profile with custom avatars, earn XP to level up, maintain daily learning streaks, manage heart lives, read bite-sized programming lessons, and complete coding quizzes and challenges.",
      },
      problemStatement: {
        id: "Materi pengenalan pemrograman yang penuh teks kaku membuat anak-anak cepat bosan dan merasa coding itu sulit.",
        en: "Young beginners quickly lose motivation when introduced to programming through dry, text-heavy documentation without playful feedback or clear milestones.",
      },
      proposedSolution: {
        id: "Membungkus pembelajaran logika, HTML, CSS, dan JavaScript ke dalam dasbor bergaya game dengan bar progres XP, nyawa, 20+ soal kuis, 15 tantangan coding, 7 topik materi ringkas, dan piala koleksi badge.",
        en: "Turn foundational web & logic learning into a vibrant RPG-style dashboard with XP progress bars, hearts/lives, daily streaks, 20+ coding quizzes, 15 coding challenges, 7 concise topic guides, and collectible badges.",
      },
      mainFeatures: [
        {
          id: "Profil pemain bergaya game dengan avatar kustom, progres XP & Level, indikator Nyawa, serta Hari Streak",
          en: "Gamified student profile header with custom avatar, Level & XP progress bar, heart lives, and daily streak counter",
        },
        {
          id: "Empat menu aktivitas utama: Quiz Coding (20+ soal), Code Challenge (15 tantangan), Materi Singkat (7 topik), dan Profil Saya",
          en: "Four structured learning hubs: Quiz Coding (20+ MCQs), Code Challenge (15 challenges), Materi Singkat (7 core topics), and Profil Saya",
        },
        {
          id: "Sistem penghargaan Koleksi Badge untuk merayakan pencapaian belajar anak",
          en: "Collectible achievement badge showcase rewarding learning milestones",
        },
        {
          id: "Kontrol musik latar dan antarmuka penuh warna yang ramah bagi pelajar pemula",
          en: "Playful audio toggle and colorful, child-friendly visual hierarchy",
        },
      ],
      technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Gamified EdTech"],
      developmentProcess: [
        {
          step: { id: "01 · Desain Mekanik Gamifikasi", en: "01 · Gamification Loop Design" },
          description: {
            id: "Merancang sistem poin XP, kenaikan level, batas nyawa, dan badge agar anak termotivasi berlatih rutin.",
            en: "Designed XP thresholds, level progression, heart lives, and badge rewards tailored to keep kids excited to practice.",
          },
        },
        {
          step: { id: "02 · Kurikulum Ringkas & Tantangan", en: "02 · Bite-Sized Curriculum & Challenges" },
          description: {
            id: "Menyusun 7 topik materi dasar berdampingan dengan 20+ kuis pilihan ganda dan 15 tantangan praktik.",
            en: "Structured 7 concise lesson modules alongside 20+ quizzes and 15 interactive coding challenges.",
          },
        },
        {
          step: { id: "03 · Antarmuka Ceria & Jelas", en: "03 · Kid-Friendly Visual Polish" },
          description: {
            id: "Menggunakan kartu aktivitas berukuran besar dan ikon ekspresif yang mudah dikenali anak-anak.",
            en: "Crafted bright, high-contrast activity cards and playful iconography for effortless navigation.",
          },
        },
      ],
      roleAndContributions: {
        id: "Developer & EdTech Designer — Perancangan gamifikasi, antarmuka dasbor belajar, modul kuis/tantangan, dan sistem progres.",
        en: "Developer & EdTech Designer — Gamification mechanics, dashboard UI, quiz/challenge modules, and progression system.",
      },
      screenshotCaption: {
        id: "Dasbor CodeQuest Kids — Profil pemain Aten (Lv.1 Pemula Coding), bar XP, 4 kartu aktivitas utama, dan Koleksi Badge.",
        en: "CodeQuest Kids Dashboard — Player level & XP bar, heart lives, activity counters, 4 learning modes, and badge collection.",
      },
    },
  },
  {
    id: "scoody",
    indexNumber: "11",
    title: "Scoody",
    shortTitle: "Scoody — Interactive IT Quiz Race",
    aliases: ["Scoody (STIKOM Code of Design)"],
    categoryId: "web-development",
    categoryLabel: { id: "Pengembangan Web", en: "Web Development" },
    summary: {
      id: "Platform kuis & aktivitas kampus interaktif dengan mekanik balapan mobil melintasi checkpoint secara real-time.",
      en: "Interactive campus & IT knowledge race game combining timed software/computing quizzes with live track progression.",
    },
    imageUrl: "/images/projects/11-scoody.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "Scoody menghadirkan pendekatan UI/UX modern dan interaktif untuk kegiatan kampus — memadukan kuis pengetahuan perangkat lunak & teknologi informasi dengan lintasan balap visual dari START menuju FINISH yang melaju setiap kali pemain menjawab tepat waktu.",
        en: "Scoody brings playful, modern UI/UX energy to campus digital experiences — featuring an interactive timed IT & software quiz race where answering computing questions accurately advances the player's car checkpoint-by-checkpoint from START to FINISH.",
      },
      problemStatement: {
        id: "Kuis pengenalan teknologi dan permainan interaktif di acara kampus sering terasa monoton jika hanya berupa formulir soal biasa.",
        en: "Campus orientation games and introductory software/IT quizzes often feel static and repetitive when presented as plain forms.",
      },
      proposedSolution: {
        id: "Memadukan kartu soal berkejelasan tinggi dengan animasi lintasan balap ber-checkpoint, penghitung waktu mundur, indikator posisi, dan efek suara.",
        en: "Pair clean, high-legibility question cards with a live visual race track, countdown timer, checkpoint indicators, score counter, and audio feedback.",
      },
      mainFeatures: [
        {
          id: "Lintasan balap visual yang menggerakkan mobil pemain melewati titik checkpoint menuju garis FINISH",
          en: "Visual race-track progress bar advancing the player's car across checkpoints toward the finish line",
        },
        {
          id: "Penghitung waktu mundur per soal, indikator posisi (1/7), dan papan skor langsung",
          en: "Per-question countdown timer, position indicator, and live score badge",
        },
        {
          id: "Kartu pertanyaan bertopik teknologi/software dengan pilihan jawaban A/B/C/D berukuran tegas",
          en: "Topic-tagged computing & software multiple-choice cards with large A/B/C/D interactive buttons",
        },
        {
          id: "Pengaturan audio langsung dan kontras antarmuka yang tajam untuk layar proyektor maupun laptop",
          en: "Built-in sound toggle and crisp modern campus game UI/UX",
        },
      ],
      technologies: ["Modern Web UI/UX", "Interactive Quiz Engine", "JavaScript / TypeScript", "Responsive CSS"],
      developmentProcess: [
        {
          step: { id: "01 · Mekanik Kuis Balapan", en: "01 · Interactive Game Loop" },
          description: {
            id: "Menghubungkan ketepatan jawaban dan batas waktu langsung dengan perpindahan posisi mobil di lintasan.",
            en: "Connected quiz answer accuracy and countdown speed directly to checkpoint movement on the race track.",
          },
        },
        {
          step: { id: "02 · Keterbacaan di Bawah Waktu", en: "02 · Clear Visual Hierarchy" },
          description: {
            id: "Memisahkan area lintasan visual di atas dengan kartu soal putih bersih di bawah agar fokus baca terjaga.",
            en: "Balanced the animated top race track with a high-contrast white question card for instant readability.",
          },
        },
        {
          step: { id: "03 · Poles Interaksi Kampus", en: "03 · Campus Showcase Polish" },
          description: {
            id: "Menambahkan kontrol suara, indikator detik, dan badge status yang responsif untuk kegiatan bersama.",
            en: "Added audio cues, timer states, and clean badge typography suited for student events.",
          },
        },
      ],
      roleAndContributions: {
        id: "UI/UX Designer & Web Developer — Desain visual permainan, logika timer & checkpoint, serta tata letak soal interaktif.",
        en: "UI/UX Designer & Web Developer — Visual game interface, timer/checkpoint state logic, and interactive question layout.",
      },
      screenshotCaption: {
        id: "Scoody — Lintasan balap kuis interaktif lengkap dengan timer detik, indikator posisi, skor, dan soal bertopik Software.",
        en: "Scoody Interactive Quiz — Live checkpoint car race track, countdown timer, score header, and software topic question card.",
      },
    },
  },
  {
    id: "karsa",
    indexNumber: "12",
    title: "KARSA",
    shortTitle: "KARSA — Karitas Sahabat Belajar",
    aliases: ["Karitas Sahabat Belajar"],
    categoryId: "education-technology",
    categoryLabel: { id: "Teknologi Pendidikan", en: "Education Technology" },
    summary: {
      id: "Aplikasi belajar interaktif multi-peran untuk SD Karitas Purwokerto yang mendukung latihan soal, materi, dan tugas di luar kelas.",
      en: "Multi-role interactive learning application for SD Karitas Purwokerto supporting exercises, assignments, and school management.",
    },
    imageUrl: "/images/projects/12-karsa.webp",
    imageOrientation: "portrait",
    detail: {
      overview: {
        id: "KARSA (Karitas Sahabat Belajar) adalah aplikasi pembelajaran interaktif untuk SD Karitas Purwokerto yang dimigrasikan secara menyeluruh dari prototipe React Native/Expo ke Flutter/Dart (lengkap dengan pratinjau HTML offline 41 layar). Melayani 5 peran sekolah (Siswa, Orang Tua, Guru, Wali Kelas, dan Operator Sekolah) melalui satu halaman login cerdas berbasis NIP/NISN.",
        en: "KARSA (Karitas Sahabat Belajar) is a dedicated interactive educational application built for SD Karitas Purwokerto, migrated from an initial React Native/Expo prototype to a full Flutter/Dart architecture alongside an offline 41-screen HTML preview. It supports 5 school roles through a unified smart NIP/NISN login.",
      },
      problemStatement: {
        id: "Siswa SD, guru, dan orang tua membutuhkan pendamping belajar digital yang ramah untuk latihan soal di rumah, pemantauan nilai, dan pengelolaan materi kelas.",
        en: "Elementary students, teachers, and parents at SD Karitas needed an approachable digital companion to bridge classroom materials, practice exercises, grade reports, and school administration.",
      },
      proposedSolution: {
        id: "Membangun aplikasi mobile yang otomatis mengenali peran pengguna dari NIP atau NISN yang diketik, lalu mengarahkan ke ruang latihan soal, materi kurikulum, rapor nilai, atau dasbor operator.",
        en: "Build a warm mobile application where entering a single NIP or NISN automatically detects the user's role and opens tailored learning exercises, curriculum materials, grade reports, or operator CRUD tools.",
      },
      mainFeatures: [
        {
          id: "Login satu pintu berbasis NIP/NISN yang otomatis mendeteksi 5 peran sekolah + fitur 'Ingat saya'",
          en: "Unified NIP/NISN single-screen login automatically detecting 5 roles with 'Ingat saya' quick-resume",
        },
        {
          id: "Bank latihan soal kurikulum interaktif dan pendamping tugas di luar jam kelas untuk siswa SD Karitas",
          en: "Interactive student practice exercises, curriculum bank, and out-of-classroom assignment support",
        },
        {
          id: "Modul lengkap Guru, Wali Kelas, & Operator Sekolah (Siswa, Kelas, Materi, Media, serta ekspor PDF/Excel)",
          en: "Teacher, homeroom, and school operator modules covering students, classes, materials, media, and PDF/Excel exports",
        },
        {
          id: "Dukungan tema Terang/Gelap serta penyimpanan data lokal yang persisten",
          en: "Light/Dark theme support and full local persistence",
        },
      ],
      technologies: [
        "Flutter",
        "Dart",
        "Provider",
        "SharedPreferences",
        "PDF & Excel Export",
        "React Native (Initial Prototype)",
      ],
      developmentProcess: [
        {
          step: { id: "01 · Pemetaan 5 Peran SD Karitas", en: "01 · SD Karitas Curriculum & Role Mapping" },
          description: {
            id: "Merancang alur belajar siswa, pantauan orang tua, penilaian guru/wali kelas, dan manajemen operator sekolah.",
            en: "Designed workflows tailored around SD Karitas Purwokerto's students, parents, teachers, homeroom teachers, and operators.",
          },
        },
        {
          step: { id: "02 · Deteksi Peran Otomatis", en: "02 · Smart Unified Login & Role Routing" },
          description: {
            id: "Menyederhanakan proses masuk tanpa layar pilih peran yang membingungkan — cukup ketik NIP atau NISN.",
            en: "Simplified onboarding by auto-detecting roles directly from NIP/NISN without confusing role-picker screens.",
          },
        },
        {
          step: { id: "03 · Migrasi Flutter & 41 Layar", en: "03 · Flutter Migration & 41-Screen Verification" },
          description: {
            id: "Memigrasikan kode ke arsitektur Flutter/Dart terstruktur lengkap dengan generator bank soal kurikulum.",
            en: "Migrated the prototype into structured Flutter/Dart modules backed by automated curriculum generators.",
          },
        },
      ],
      roleAndContributions: {
        id: "Lead Mobile Developer & Designer — Desain UI/UX, arsitektur 5 peran, migrasi React Native ke Flutter, dan perkakas kurikulum.",
        en: "Lead Mobile Developer & Designer — UI/UX design, multi-role architecture, React Native to Flutter migration, and curriculum tooling.",
      },
      screenshotCaption: {
        id: "Aplikasi Mobile KARSA — Halaman masuk resmi SD Karitas Purwokerto dengan deteksi peran Siswa otomatis & fitur Ingat saya.",
        en: "KARSA Mobile App — Official SD Karitas Purwokerto login screen featuring unified NIP/NISN role detection and 'Ingat saya' session resume.",
      },
    },
  },
  {
    id: "nexoraland",
    indexNumber: "13",
    title: "NexoraLand",
    shortTitle: "NEXORA: Smart Island",
    aliases: ["NEXORA: Smart Island", "NevoraIsland"],
    categoryId: "interactive-technology",
    categoryLabel: { id: "Teknologi Interaktif", en: "Interactive Technology" },
    summary: {
      id: "Game edukasi petualangan 3D berbasis web untuk pameran dengan 8 bioma pulau, Character Studio claymorphism, dan kontroler ponsel real-time.",
      en: "Exhibition-grade browser 3D educational adventure featuring 8 island biomes, claymorphism Character Studio, and real-time Wi-Fi/USB smartphone controller.",
    },
    featured: true,
    imageUrl: "/images/projects/13-nexora-land.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "NexoraLand (NEXORA: Smart Island) adalah game petualangan edukasi 3D berbasis browser yang dirancang khusus untuk pameran universitas. Pemain mendaftar di laptop, menyesuaikan karakter penjelajah di Character Studio bergaya claymorphism, memilih satu dari 8 destinasi pulau di peta dunia, lalu memindai kode QR (atau kabel USB) untuk menjadikan smartphone mereka sebagai kontroler real-time sambil menyelesaikan misi konsep data, sistem informasi, dan keamanan siber.",
        en: "NexoraLand (NEXORA: Smart Island) is a browser-based 3D educational adventure created for university exhibition play. Players register on a laptop, customize a 3D explorer in the claymorphism Character Studio, choose from 8 distinct island biomes, and connect their smartphone via Wi-Fi QR or USB as a real-time game controller while learning data, information systems, and cybersecurity.",
      },
      problemStatement: {
        id: "Game edukasi pada layar pameran jauh lebih berkesan bila pengunjung dapat mengendalikan karakter secara fisik memakai ponsel sendiri tanpa instalasi aplikasi maupun ketergantungan internet luar.",
        en: "Educational exhibition games become far more engaging when visitors can physically control a 3D world from their own phone without installing apps or relying on external cloud internet.",
      },
      proposedSolution: {
        id: "Menggabungkan dunia 3D Three.js / React Three Fiber berisikan 8 bioma pulau dengan server lokal Node.js + Socket.IO + SQLite, kontroler ponsel ganda (Wi-Fi QR & USB), misi interaktif, serta papan peringkat admin pameran.",
        en: "Combine a procedural Three.js / React Three Fiber 3D island world of 8 biomes with a local-first Node.js + Socket.IO + SQLite server, dual Wi-Fi/QR & USB phone controller modes, educational missions, and an exhibition admin leaderboard.",
      },
      mainFeatures: [
        {
          id: "8 destinasi bioma pulau 3D: Caldera Citadel, Candy Cane Isle, Violet Spore Grove, Palm Cove Hut, Mossy Ruins, Sunstone Highlands, Emerald Savannah, dan Ruby Crystal Caves",
          en: "8 procedural 3D island destinations: Caldera Citadel, Candy Cane Isle, Violet Spore Grove, Palm Cove Hut, Mossy Ruins, Sunstone Highlands, Emerald Savannah, and Ruby Crystal Caves",
        },
        {
          id: "Kontroler Smartphone real-time via Wi-Fi/QR maupun kabel USB dengan joystick sentuh, lompat, lari, interaksi, dan tombol menu jarak jauh",
          en: "Real-time Smartphone Controller via Wi-Fi QR or USB cable with touch joystick, jump, run, interact, and remote UI menu controls",
        },
        {
          id: "Character Studio 3D bergaya claymorphism (pilihan gaya pakaian, gaya rambut, topi, warna), kamera TPP/FPP, zoom preset, dan emote karakter",
          en: "Claymorphism 3D Character Studio (styles, hairstyles, hats, colors), TPP/FPP camera toggle, zoom presets, and character emotes",
        },
        {
          id: "Misi edukasi (Data Explorer, Input–Process–Output, kuis Cyber Guardian), inventori persisten SQLite, & dasbor analitik Admin",
          en: "Educational missions (Data Explorer, Input–Process–Output, Cyber Guardian quiz) + persistent SQLite inventory & Admin analytics dashboard",
        },
      ],
      technologies: [
        "React",
        "TypeScript",
        "Three.js / React Three Fiber",
        "Rapier 3D Physics",
        "Socket.IO",
        "Node.js & Express",
        "SQLite",
      ],
      developmentProcess: [
        {
          step: { id: "01 · Dunia 3D & 8 Bioma Pulau", en: "01 · 3D World & 8-Biome Architecture" },
          description: {
            id: "Membangun 8 pulau 3D prosedural ringan dengan collider fisika Rapier, arsitektur InfoCenter unik, dan kuis penemuan tiap wilayah.",
            en: "Built lightweight procedural 3D islands with Rapier physics colliders, regional discovery points, and custom biome palettes.",
          },
        },
        {
          step: { id: "02 · Jembatan Kontroler Layar Ganda", en: "02 · Low-Latency Dual-Screen Controller" },
          description: {
            id: "Merancang sinkronisasi Socket.IO dua arah melalui QR Wi-Fi lokal maupun tethering USB agar tetap stabil di ruang pameran ramai.",
            en: "Engineered bidirectional Socket.IO events supporting both local Wi-Fi QR pairing and USB fallback for exhibition reliability.",
          },
        },
        {
          step: { id: "03 · Infrastruktur Lokal Pameran", en: "03 · Local-First Exhibition Infrastructure" },
          description: {
            id: "Menyimpan sesi pemain, inventori item, skor misi, dan statistik leaderboard secara lokal di database SQLite.",
            en: "Backed missions, player inventories, and live admin leaderboards with local SQLite for zero-cloud-dependency play.",
          },
        },
      ],
      roleAndContributions: {
        id: "Creator, 3D Web & Full-Stack Interactive Developer — Dunia 3D, Character Studio, kontroler ponsel Socket.IO, misi edukasi, dan dasbor admin SQLite.",
        en: "Creator, 3D Web & Full-Stack Interactive Developer — 3D islands, Character Studio, Socket.IO mobile controller bridge, missions, and local SQLite admin system.",
      },
      screenshotCaption: {
        id: "NexoraLand (NEXORA: Smart Island) — Layar pembuka Edisi Pameran ('Jelajahi sebuah pulau kecil. Temukan bagaimana sistem informasi membentuk dunia yang luas.').",
        en: "NexoraLand (NEXORA: Smart Island) — Exhibition edition splash screen ('Explore a small island. Discover how information systems shape a vast world.').",
      },
    },
  },
  {
    id: "tenggat-80k",
    indexNumber: "14",
    title: "TENGGAT 80K",
    shortTitle: "TENGGAT 80K — Laporan Selesai*",
    aliases: ["LAPORAN SELESAI*", "Tenggat80k"],
    categoryId: "interactive-technology",
    categoryLabel: { id: "Teknologi Interaktif", en: "Interactive Technology" },
    summary: {
      id: "Komik interaktif satir karya TheMaestro@Atenn: sebagai Kiano, ambil keputusan di 8 adegan demi membuat angka 80.000 terlihat rampung — di Laporan, di Lapangan, dan di mata Warga.",
      en: "A satirical interactive comic by TheMaestro@Atenn: as Kiano, make decisions across 8 scenes to make the 80,000 figure look complete — in the Report, in the Field, and in the eyes of Citizens.",
    },
    liveUrl: "https://tenggat80k.vercel.app",
    imageUrl: "/images/projects/14-tenggat-80k.webp",
    imageOrientation: "landscape",
    detail: {
      overview: {
        id: "TENGGAT 80K (LAPORAN SELESAI*) adalah komik interaktif satir yang bisa langsung dimainkan di browser: dua kebijakan raksasa, satu meja, satu stempel. Sebagai Kiano — staf baru di Kementerian Percepatan Segala Sesuatu — kamu diberi tugas mustahil: memastikan angka 80.000 terlihat rampung tepat waktu, dari peresmian KOPDESAJA hingga kebun sawit milik BUMAG. Setiap tanda tangan punya harga: kejar laporan hijau, atau jaga kenyataan di lapangan? Semua tokoh dan lembaga bersifat fiktif; situasinya terinspirasi pemberitaan nyata.",
        en: "TENGGAT 80K (LAPORAN SELESAI*) is a satirical interactive comic you can play straight from the browser: two giant policies, one desk, one stamp. As Kiano — a new staffer at the Ministry of Accelerating Everything — you are handed an impossible task: making the 80,000 figure look complete on time, from the KOPDESAJA inauguration to the fields of BUMAG. Every signature has a price: chase the green report, or protect reality in the field? All characters and institutions are fictional; the situations are inspired by real news coverage.",
      },
      problemStatement: {
        id: "Target raksasa sering terdengar selesai di atas kertas, padahal kenyataan di lapangan dan kepercayaan warga bisa bercerita lain — kesenjangan itu jarang dibahas dengan cara yang ringan dan mengena.",
        en: "Mega-targets often sound finished on paper, while reality in the field and citizens' trust may tell a different story — a gap rarely explored in a way that feels light and hits home.",
      },
      proposedSolution: {
        id: "Mengemas kesenjangan Laporan vs. Lapangan sebagai komik interaktif: pemain mengambil keputusan di 8 adegan, dan setiap pilihan menggeser keseimbangan antara angka di Laporan, kenyataan di Lapangan, dan kepercayaan Warga — cukup dengan satu stempel di atas meja.",
        en: "Frame the Report-vs-Field gap as an interactive comic: players make decisions across 8 scenes, and every choice shifts the balance between the Report, reality in the Field, and citizens' trust — with a single stamp on the desk.",
      },
      mainFeatures: [
        {
          id: "8 adegan keputusan interaktif mengejar target 80.000 — dari peresmian KOPDESAJA hingga kebun sawit BUMAG",
          en: "8 interactive decision scenes chasing the 80,000 target — from the KOPDESAJA inauguration to the BUMAG palm fields",
        },
        {
          id: "Tiga tarikan kepentingan yang saling beradu di setiap pilihan: Laporan, Lapangan, dan Warga",
          en: "Three competing pulls in every choice: the Report, the Field, and the Citizens",
        },
        {
          id: "Narasi satir panel komik penuh dialog Pak Ilham & Kiano, judul 'LAPORAN SELESAI*', dan stempel 'SANGAT PENTING'",
          en: "Satirical comic-panel storytelling with Pak Ilham & Kiano dialogue, the 'LAPORAN SELESAI*' title, and the 'SANGAT PENTING' stamp",
        },
        {
          id: "Langsung bisa dimainkan dari browser, lengkap dengan trailer versi 1 sebelum mulai bertugas",
          en: "Playable straight in the browser, complete with a version-1 trailer before your shift starts",
        },
      ],
      technologies: [
        "Interactive Comic Game",
        "Branching Narrative",
        "Browser Game",
        "Satirical Storytelling",
      ],
      developmentProcess: [
        {
          step: { id: "01 · Satu Meja, Satu Stempel", en: "01 · One Desk, One Stamp" },
          description: {
            id: "Merancang premis satirnya: Kiano, staf baru di Kementerian Percepatan Segala Sesuatu, berhadapan langsung dengan Pak Ilham dan target mustahil 80.000.",
            en: "Designed the satirical premise: Kiano, a new staffer at the Ministry of Accelerating Everything, facing Pak Ilham and the impossible 80,000 target head-on.",
          },
        },
        {
          step: { id: "02 · 8 Adegan, 3 Tarikan Kepentingan", en: "02 · 8 Scenes, 3 Competing Pulls" },
          description: {
            id: "Menyusun 8 adegan keputusan di mana angka Laporan, kondisi Lapangan, dan kepercayaan Warga terus saling menarik satu sama lain.",
            en: "Structured 8 decision scenes where the Report figure, Field reality, and Citizens' trust keep pulling against each other.",
          },
        },
        {
          step: { id: "03 · Panel Komik yang Bisa Dimainkan", en: "03 · A Comic You Can Play" },
          description: {
            id: "Menghadirkan dialog bergaya komik dan cap stempel sebagai inti pengalaman — pemain ikut menandatangani jalannya cerita, bukan sekadar membacanya.",
            en: "Brought comic-style dialogue and the rubber stamp to the center of the experience — players sign the story into motion instead of only reading it.",
          },
        },
      ],
      roleAndContributions: {
        id: "Creator — TheMaestro@Atenn: penulis cerita & pengembang komik interaktif, dari naskah 8 adegan hingga sistem keputusan Laporan/Lapangan/Warga yang bisa dimainkan langsung di browser.",
        en: "Creator — TheMaestro@Atenn: writer and developer of the interactive comic, from the 8-scene script to the playable Report/Field/Citizens decision system in the browser.",
      },
      screenshotCaption: {
        id: "TENGGAT 80K (LAPORAN SELESAI*) — Panel pembuka: Pak Ilham menyambut Kiano di tim percepatan, TARGET 80.000 oleh TheMaestro@Atenn, dan stempel 'SANGAT PENTING'.",
        en: "TENGGAT 80K (LAPORAN SELESAI*) — Opening panel: Pak Ilham welcomes Kiano to the acceleration team, TARGET 80.000 by TheMaestro@Atenn, and the 'SANGAT PENTING' stamp.",
      },
    },
  },
];

export const EXPERIMENTS_DATA: ExperimentItem[] = [
  {
    id: "exp-nexora-bridge",
    code: "EXP // 01",
    domainKey: "game",
    domain: { id: "Pengembangan Game", en: "Game Development" },
    title: {
      id: "Kontroler Ponsel Wi-Fi/USB & Eksplorasi 8 Bioma Pulau",
      en: "Dual-Screen Wi-Fi/USB Mobile Controller & 8-Biome World",
    },
    status: { id: "Prototipe Interaktif", en: "Interactive Prototype" },
    summary: {
      id: "Sinkronisasi joystick sentuh smartphone berlatensi rendah via Socket.IO melintasi 8 pulau 3D prosedural di NexoraLand.",
      en: "Low-latency smartphone touch joystick & remote menu control synchronized via Socket.IO across 8 procedural 3D island biomes in NexoraLand.",
    },
    relatedProject: "NexoraLand (NEXORA: Smart Island)",
  },
  {
    id: "exp-ai-workspace",
    code: "EXP // 02",
    domainKey: "ai",
    domain: { id: "Eksperimen AI", en: "AI Experiments" },
    title: {
      id: "Asisten Akademik & Pipeline Penalaran Multi-Agen",
      en: "Academic Companion & Multi-Agent Reasoning Pipelines",
    },
    status: { id: "Prototipe Interaktif", en: "Interactive Prototype" },
    summary: {
      id: "Merancang alur penyusunan dokumen/proyek kuliah di AxonAI serta kolaborasi agen spesialis di synapseAI STUDIO.",
      en: "Exploring structured academic document/project workflows in AxonAI alongside multi-agent Planner → Reasoning → Reflection pipelines in synapseAI STUDIO.",
    },
    relatedProject: "AxonAI & synapseAI STUDIO",
  },
  {
    id: "exp-ux-heuristics",
    code: "EXP // 03",
    domainKey: "ux",
    domain: { id: "Eksperimen UI/UX", en: "UI/UX Experiments" },
    title: {
      id: "Evaluasi Kualitas Situs & Sistem Desain Claymorphism",
      en: "Editorial Website Auditing & Claymorphism Design Systems",
    },
    status: { id: "Prototipe Interaktif", en: "Interactive Prototype" },
    summary: {
      id: "Menguji penilaian kegunaan 6 kategori di UI/UX PULSE serta eksplorasi antarmuka claymorphism lembut pada Mamyukk & NexoraLand.",
      en: "Testing six-category website usability scoring in UI/UX PULSE alongside tactile claymorphism surfaces in Mamyukk & NexoraLand.",
    },
    relatedProject: "UI/UX PULSE & Mamyukk",
  },
  {
    id: "exp-creative-coding",
    code: "EXP // 04",
    domainKey: "creative",
    domain: { id: "Creative Coding", en: "Creative Coding" },
    title: {
      id: "Transisi Cahaya Radial & Koreografi Buku Cerita Digital",
      en: "Scroll-Driven Radial Light & Digital Storybook Motion",
    },
    status: { id: "Prototipe Interaktif", en: "Interactive Prototype" },
    summary: {
      id: "Memadukan palet terang claymorphism yang ringan di GPU dengan transisi scroll radial light dan navigasi bab bergaya Editions.",
      en: "Combining lightweight claymorphism surfaces with GPU-friendly GSAP ScrollTrigger radial light choreography and chapter navigation.",
    },
  },
];

export const LEARNING_JOURNEY_DATA: JourneyItem[] = [
  {
    id: "journey-01",
    phase: { id: "FONDASI AKADEMIK", en: "ACADEMIC FOUNDATION" },
    title: {
      id: "Sistem Informasi di STIKOM Yos Sudarso Purwokerto",
      en: "Information Systems at STIKOM Yos Sudarso Purwokerto",
    },
    categoryKey: "Foundation",
    categoryLabel: { id: "Fondasi", en: "Foundation" },
    description: {
      id: "Membangun fondasi analisis sistem informasi, rekayasa perangkat lunak, logika basis data, serta perancangan solusi digital yang berpusat pada kebutuhan manusia.",
      en: "Building a structured foundation in information systems, software engineering principles, database logic, and user-centered digital solutions.",
    },
    tags: ["Information Systems", "System Analysis", "Problem Solving"],
  },
  {
    id: "journey-02",
    phase: { id: "EKSPLORASI PRAKTIS", en: "HANDS-ON EXPLORATION" },
    title: {
      id: "Membangun Lintas Platform: Web, Mobile Flutter & UI/UX",
      en: "Full-Spectrum Building Across Web, Flutter Mobile & UI/UX",
    },
    categoryKey: "Current Exploration",
    categoryLabel: { id: "Eksplorasi Aktif", en: "Current Exploration" },
    description: {
      id: "Mengembangkan berbagai aplikasi nyata dengan React, Next.js, TypeScript, Flutter/Dart, Python, Tailwind CSS, dan Figma — mulai dari Kios Mama, KARSA, NIRVAUMKM, hingga Mamyukk dan UI/UX PULSE.",
      en: "Building real multi-role systems across React, Next.js, TypeScript, Flutter/Dart, Python, Tailwind CSS, and Figma — from Kios Mama, KARSA, and NIRVAUMKM to Mamyukk and UI/UX PULSE.",
    },
    tags: ["React", "Next.js", "TypeScript", "Flutter", "Python", "Figma"],
  },
  {
    id: "journey-03",
    phase: { id: "TONGGAK KREATIF", en: "CREATIVE MILESTONE" },
    title: {
      id: "Dunia Pameran 3D Interaktif & Ruang Kerja AI",
      en: "Interactive 3D Exhibition Worlds & AI Workspaces",
    },
    categoryKey: "Milestone",
    categoryLabel: { id: "Pencapaian", en: "Milestone" },
    description: {
      id: "Melangkah lebih jauh ke ruang kerja AI (AxonAI, synapseAI STUDIO), absensi pengenalan wajah (FaceSmartAttendance), serta game edukasi 3D dengan kontroler ponsel real-time di NexoraLand.",
      en: "Expanding into AI productivity & multi-agent studios (AxonAI, synapseAI STUDIO), smart vision attendance (FaceSmartAttendance), and 3D educational gaming with real-time phone controllers in NexoraLand.",
    },
    tags: ["Three.js / R3F", "Socket.IO", "AI Workspaces", "EdTech"],
  },
  {
    id: "journey-04",
    phase: { id: "TARGET BERIKUTNYA", en: "NEXT HORIZON" },
    title: {
      id: "Magang Software Engineering & Rekayasa Produk Skala Nyata",
      en: "Software Engineering Internships & Scalable Product Craft",
    },
    categoryKey: "Future Goal",
    categoryLabel: { id: "Tujuan Ke Depan", en: "Future Goal" },
    description: {
      id: "Memperdalam arsitektur perangkat lunak yang bersih, pengujian otomatis, kolaborasi tim engineering, serta pengembangan produk web, mobile, dan AI yang berdampak luas.",
      en: "Deepening software architecture, automated testing practices, collaborative engineering workflows, and production-grade web, mobile, and AI systems.",
    },
    tags: ["Software Engineering", "Clean Architecture", "Collaborative Teams"],
  },
];
