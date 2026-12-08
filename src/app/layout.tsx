import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#F7FAF9",
};

export const metadata: Metadata = {
  title: "Aten — Portofolio Developer Pribadi · Personal Developer Portfolio",
  description:
    "Halo, aku Aten! Mahasiswa Sistem Informasi di STIKOM Yos Sudarso Purwokerto, Aspiring Software Engineer, AI Enthusiast, & Game Developer. Jelajahi 13 karya portofolio pilihan dalam Bahasa Indonesia & English.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-canvas text-teal-primary font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
