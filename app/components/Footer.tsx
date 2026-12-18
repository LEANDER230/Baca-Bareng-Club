"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GrowBarengLogo } from "./Navbar";

type BrandTheme = "grow" | "baca" | "hours" | "festival";

function getTheme(pathname: string): BrandTheme {
  if (
    pathname.startsWith("/baca-bareng") ||
    pathname.startsWith("/30-day-challenge") ||
    pathname.startsWith("/digital-detox")
  ) {
    return "baca";
  }
  if (pathname.startsWith("/hours-and-miles")) {
    return "hours";
  }
  if (pathname.startsWith("/berani-mulai-festival")) {
    return "festival";
  }
  return "grow";
}

const FOOTER_CONFIG: Record<
  BrandTheme,
  {
    bg: string;
    border: string;
    accent: string;
    title: string;
    desc: string;
    igHandle: string;
    igUrl: string;
    links: { href: string; label: string }[];
    copyright: string;
  }
> = {
  grow: {
    bg: "bg-[#262323]",
    border: "border-white/10",
    accent: "text-[#18B98B]",
    title: "Grow Bareng",
    desc: "Ekosistem komunitas pengembangan diri anak muda—dari literasi, olahraga santai, hingga festival keberanian.",
    igHandle: "@grow.bareng",
    igUrl: "https://instagram.com/grow.bareng",
    links: [
      { href: "/baca-bareng", label: "Baca Bareng Club" },
      { href: "/hours-and-miles", label: "Hours & Miles" },
      { href: "/berani-mulai-festival", label: "Berani Mulai Festival" },
      { href: "/volunteer", label: "Volunteer & Tim Internal" },
      { href: "/kolaborasi", label: "Kolaborasi Brand" },
    ],
    copyright: "© 2026 Grow Bareng. All rights reserved.",
  },
  baca: {
    bg: "bg-[#0B2D48]",
    border: "border-white/10",
    accent: "text-[#6FD3FA]",
    title: "Baca Bareng Club",
    desc: "Baca Bareng, Kolaborasi Bareng, Kasih Impact Bareng. Ruang tumbuh yang nyaman untuk membangun kebiasaan membaca.",
    igHandle: "@bacabareng.club",
    igUrl: "https://instagram.com/bacabareng.club",
    links: [
      { href: "/30-day-challenge", label: "30 Day Morning Reading Challenge" },
      { href: "/digital-detox", label: "Digital Detox: Silent Reading" },
      { href: "/kolaborasi", label: "Kolaborasi Brand & Media Partner" },
      { href: "/", label: "Kembali ke Grow Bareng" },
    ],
    copyright: "© 2026 Baca Bareng Club. Part of Grow Bareng.",
  },
  hours: {
    bg: "bg-[#2E2A27]",
    border: "border-[#FBB040]/20",
    accent: "text-[#FBB040]",
    title: "Hours & Miles",
    desc: "10% Sport, 10% Networking, 80% Have Fun. Bergerak santai, eksplor alam, dan pulang bawa teman baru.",
    igHandle: "@hoursnmiles",
    igUrl: "https://instagram.com/hoursnmiles",
    links: [
      { href: "/hours-and-miles#program", label: "Running & Networking" },
      { href: "/hours-and-miles#back-to-nature", label: "Explore Back to Nature" },
      { href: "/hours-and-miles#daftar", label: "Daftar & Pembayaran" },
      { href: "/", label: "Kembali ke Grow Bareng" },
    ],
    copyright: "© 2026 Hours & Miles. Part of Grow Bareng.",
  },
  festival: {
    bg: "bg-[#1C1E3A]",
    border: "border-white/10",
    accent: "text-[#FFDE59]",
    title: "Berani Mulai Festival",
    desc: "Closing the gap between intention and action. Pantau terus update rangkaian Goes to Festival.",
    igHandle: "@beranimulaifest",
    igUrl: "https://instagram.com/beranimulaifest",
    links: [
      { href: "/berani-mulai-festival#experience", label: "Booth Experience" },
      { href: "/kolaborasi", label: "Kolaborasi & Sponsor" },
      { href: "/volunteer", label: "Gabung Volunteer" },
      { href: "/", label: "Kembali ke Grow Bareng" },
    ],
    copyright: "© 2026 Berani Mulai Festival. Part of Grow Bareng.",
  },
};

export default function Footer() {
  const pathname = usePathname();
  const theme = getTheme(pathname);
  const config = FOOTER_CONFIG[theme];

  return (
    <footer className={`${config.bg} text-white`}>
      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <h3 className="text-xl font-extrabold">{config.title}</h3>
          <p className="text-sm text-white/75 leading-relaxed max-w-sm">
            {config.desc}
          </p>
          <div className="pt-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2">
              Powered By
            </p>
            <GrowBarengLogo size="sm" dark />
          </div>
        </div>

        <div className="md:col-span-4 space-y-3">
          <p className={`text-sm font-bold ${config.accent}`}>Program &amp; Halaman</p>
          <ul className="space-y-2.5 text-sm text-white/80">
            {config.links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white transition">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className={`text-sm font-bold ${config.accent}`}>Kontak &amp; Sosial Media</p>
          <a
            href={config.igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm text-white/80 hover:text-white transition"
          >
            Instagram: {config.igHandle}
          </a>
        </div>
      </div>

      <div className={`border-t ${config.border} py-5 px-5 text-center text-xs text-white/50`}>
        {config.copyright}
      </div>
    </footer>
  );
}
