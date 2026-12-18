"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

function BrandImage({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) return <>{fallback}</>;

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-8 sm:h-9 w-auto object-contain"
    />
  );
}

export function GrowBarengLogo() {
  return (
    <BrandImage
      src="/logo-grow-bareng.png"
      alt="Grow Bareng"
      fallback={
        <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#2D6246]">
          Grow <span className="text-[#5A9A77]">Bareng</span>
        </span>
      }
    />
  );
}

export function BacaBarengLogo() {
  return (
    <BrandImage
      src="/logo-baca-bareng.png"
      alt="Baca Bareng Club"
      fallback={
        <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#0B2D48]">
          Baca Bareng <span className="text-[#28A9EB]">Club.</span>
        </span>
      }
    />
  );
}

export function HoursAndMilesLogo() {
  return (
    <BrandImage
      src="/logo-hours-and-miles.png"
      alt="Hours & Miles"
      fallback={
        <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#353838]">
          Hours <span className="text-[#E85731]">&amp; Miles</span>
        </span>
      }
    />
  );
}

export function BeraniMulaiLogo() {
  return (
    <BrandImage
      src="/logo-berani-mulai.png"
      alt="Berani Mulai Festival"
      fallback={
        <span className="font-extrabold text-base sm:text-lg tracking-tight text-white">
          Berani Mulai <span className="text-[#FFDE59]">Fest</span>
        </span>
      }
    />
  );
}

const THEME_CONFIG: Record<
  BrandTheme,
  {
    headerBg: string;
    border: string;
    linkText: string;
    linkActive: string;
    ctaBg: string;
    ctaHref: string;
    ctaLabel: string;
    homeHref: string;
    logo: React.ReactNode;
    links: { href: string; label: string }[];
    mobileBtn: string;
    mobileBg: string;
  }
> = {
  grow: {
    headerBg: "bg-white/95",
    border: "border-slate-200/80",
    linkText: "text-slate-600 hover:text-[#2D6246]",
    linkActive: "text-[#2D6246] bg-[#5A9A77]/10",
    ctaBg: "bg-[#5A9A77] hover:bg-[#498263] text-white",
    ctaHref: "/kolaborasi",
    ctaLabel: "Kolaborasi",
    homeHref: "/",
    logo: <GrowBarengLogo />,
    links: [
      { href: "/baca-bareng", label: "Baca Bareng" },
      { href: "/hours-and-miles", label: "Hours & Miles" },
      { href: "/berani-mulai-festival", label: "Berani Mulai" },
      { href: "/volunteer", label: "Volunteer" },
    ],
    mobileBtn: "text-[#353838] border-slate-200 bg-slate-50",
    mobileBg: "bg-white border-slate-200",
  },
  baca: {
    headerBg: "bg-[#F4FAFC]/95",
    border: "border-[#BFDAE4]/70",
    linkText: "text-[#0B2D48]/75 hover:text-[#0B2D48]",
    linkActive: "text-[#0B2D48] bg-[#BFDAE4]/40",
    ctaBg: "bg-[#0B2D48] hover:bg-[#163F62] text-white",
    ctaHref: "/30-day-challenge",
    ctaLabel: "Daftar",
    homeHref: "/baca-bareng",
    logo: <BacaBarengLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/30-day-challenge", label: "30 Day Challenge" },
      { href: "/digital-detox", label: "Digital Detox" },
    ],
    mobileBtn: "text-[#0B2D48] border-[#BFDAE4] bg-white",
    mobileBg: "bg-[#F4FAFC] border-[#BFDAE4]/70",
  },
  hours: {
    headerBg: "bg-[#FFF9F0]/95",
    border: "border-[#FBB040]/35",
    linkText: "text-[#353838]/75 hover:text-[#E85731]",
    linkActive: "text-[#C94422] bg-[#FBB040]/20",
    ctaBg: "bg-[#E85731] hover:bg-[#C94422] text-white",
    ctaHref: "/hours-and-miles#program",
    ctaLabel: "Ikut Event",
    homeHref: "/hours-and-miles",
    logo: <HoursAndMilesLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/hours-and-miles#program", label: "Program" },
    ],
    mobileBtn: "text-[#353838] border-[#FBB040]/50 bg-white",
    mobileBg: "bg-[#FFF9F0] border-[#FBB040]/35",
  },
  festival: {
    headerBg: "bg-[#292C52]/95",
    border: "border-white/10",
    linkText: "text-white/75 hover:text-white",
    linkActive: "text-[#FFDE59] bg-white/10",
    ctaBg: "bg-[#FFDE59] hover:bg-[#F5D242] text-[#292C52]",
    ctaHref: "/kolaborasi",
    ctaLabel: "Kolaborasi",
    homeHref: "/berani-mulai-festival",
    logo: <BeraniMulaiLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/berani-mulai-festival#experience", label: "Experience" },
      { href: "/volunteer", label: "Volunteer" },
    ],
    mobileBtn: "text-white border-white/20 bg-white/10",
    mobileBg: "bg-[#292C52] border-white/10",
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = getTheme(pathname);
  const config = THEME_CONFIG[theme];

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${config.headerBg} ${config.border}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href={config.homeHref}
          onClick={() => setMenuOpen(false)}
          className="shrink-0 flex items-center"
        >
          {config.logo}
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {config.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                  isActive ? config.linkActive : config.linkText
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={config.ctaHref}
            className={`ml-3 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${config.ctaBg}`}
          >
            {config.ctaLabel}
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Menu"
          className={`md:hidden w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition ${config.mobileBtn}`}
        >
          {menuOpen ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          className={`md:hidden border-t px-4 py-3 space-y-1 shadow-lg ${config.mobileBg}`}
        >
          {config.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive ? config.linkActive : config.linkText
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={config.ctaHref}
            onClick={() => setMenuOpen(false)}
            className={`block mt-2 px-4 py-3 rounded-xl text-sm font-bold text-center transition ${config.ctaBg}`}
          >
            {config.ctaLabel}
          </Link>
        </div>
      )}
    </header>
  );
}
