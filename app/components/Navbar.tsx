"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type BrandTheme = "grow" | "baca" | "hours" | "festival";
type LogoProps = { size?: "sm" | "md" | "lg"; dark?: boolean };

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

export function GrowBarengLogo({ size = "md", dark = false }: LogoProps) {
  const iconClass =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const topText =
    size === "sm" ? "text-[14px]" : size === "lg" ? "text-[22px]" : "text-[18px]";
  const bottomText =
    size === "sm" ? "text-[8px]" : size === "lg" ? "text-[12px]" : "text-[10px]";

  const greenColor = dark ? "#14D496" : "#00B37E";
  const arrowColor = dark ? "#F5F6E8" : "#141414";
  const barengColor = dark ? "text-white" : "text-[#141414]";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      {/* Logo transparan tanpa latar belakang */}
      <svg className={`${iconClass} shrink-0`} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M7 13.5L18 4L29 13.5"
          stroke={greenColor}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 20.5L18 10.5L30 20.5"
          stroke={greenColor}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 26.5L18 19L25.5 26.5"
          stroke={arrowColor}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 20.5V32"
          stroke={arrowColor}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          style={{ color: greenColor }}
          className={`font-black tracking-[0.04em] ${topText}`}
        >
          GROW
        </span>
        <span
          className={`font-extrabold tracking-[0.34em] mt-0.5 ${bottomText} ${barengColor}`}
        >
          BARENG
        </span>
      </span>
    </span>
  );
}

export function BacaBarengLogo({ size = "md" }: LogoProps) {
  const iconClass =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-11" : "w-8 h-9";
  const textClass =
    size === "sm" ? "text-[13px]" : size === "lg" ? "text-[18px]" : "text-[15px]";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      <svg className={`${iconClass} shrink-0`} viewBox="0 0 40 44" fill="none" aria-hidden="true">
        <path
          d="M4 11L25 2.5C26.7 1.8 28.5 3.1 28.5 4.9V28.5C28.5 30 27.5 31.3 26.1 31.8L4 37.5V11Z"
          fill="#38BDF8"
          fillOpacity="0.85"
        />
        <path
          d="M4 12.5C4 10.6 5.6 9 7.5 9H32.5C34.4 9 36 10.6 36 12.5V31.5C36 33.4 34.4 35 32.5 35H29.5L26.5 41.5L23.5 35H7.5C5.6 35 4 33.4 4 31.5V12.5Z"
          fill="#0099EE"
          fillOpacity="0.72"
        />
        <path
          d="M4 12.5C4 10.6 5.6 9 7.5 9H28.5V28.5C28.5 30 27.5 31.3 26.1 31.8L4 35V12.5Z"
          fill="#0284C7"
          fillOpacity="0.55"
        />
      </svg>
      <span className={`font-extrabold tracking-tight text-[#0A2B4C] whitespace-nowrap ${textClass}`}>
        Baca Bareng <span className="text-[#0099EE]">Club.</span>
      </span>
    </span>
  );
}

export function HoursAndMilesLogo({ size = "md" }: LogoProps) {
  const iconClass =
    size === "sm" ? "w-7 h-6" : size === "lg" ? "w-10 h-8" : "w-8 h-7";
  const textClass =
    size === "sm" ? "text-[13px]" : size === "lg" ? "text-[18px]" : "text-[15px]";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      {/* Ikon gunung transparan tanpa lingkaran background */}
      <svg className={`${iconClass} shrink-0`} viewBox="0 0 36 30" fill="none" aria-hidden="true">
        <path
          d="M4 24.5L11.5 9C12.3 7.4 14.5 7.4 15.3 9L18.3 15L21.7 11.4C22.9 10.1 25 10.4 25.8 12L31.5 23.2C32.2 24.6 31.2 26 29.7 26H5.8C4.3 26 3.3 24.6 4 24.5Z"
          stroke="#FF5C1A"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`font-extrabold tracking-tight text-[#1F1F1F] whitespace-nowrap ${textClass}`}>
        Hours <span className="text-[#FF5C1A]">&amp; Miles</span>
      </span>
    </span>
  );
}

export function BeraniMulaiLogo({ size = "md" }: LogoProps) {
  const iconClass =
    size === "sm" ? "w-6 h-7" : size === "lg" ? "w-9 h-11" : "w-7 h-9";
  const textClass =
    size === "sm" ? "text-[13px]" : size === "lg" ? "text-[18px]" : "text-[15px]";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      <svg className={`${iconClass} shrink-0`} viewBox="0 0 30 40" fill="none" aria-hidden="true">
        <ellipse cx="15" cy="20" rx="12.5" ry="17" stroke="#FF5232" strokeWidth="1.5" strokeOpacity="0.85" />
        <ellipse cx="15" cy="20" rx="10" ry="14" stroke="#FF5232" strokeWidth="1.6" strokeDasharray="18 3" />
        <ellipse cx="15" cy="20" rx="7.5" ry="10.8" stroke="#FFD600" strokeWidth="1.6" strokeDasharray="14 2.5" />
        <ellipse cx="15" cy="20" rx="5" ry="7.6" stroke="#FF5232" strokeWidth="1.6" strokeDasharray="10 2" />
        <ellipse cx="15" cy="20" rx="2.5" ry="4.2" stroke="#FFD600" strokeWidth="1.6" />
      </svg>
      <span className={`font-extrabold tracking-tight text-white whitespace-nowrap ${textClass}`}>
        Berani Mulai <span className="text-[#FFD600]">Fest</span>
      </span>
    </span>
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
    border: "border-slate-200",
    linkText: "text-[#141414]/75 hover:text-[#00B37E]",
    linkActive: "text-[#00996B] bg-[#00B37E]/12",
    ctaBg: "bg-[#00B37E] hover:bg-[#00996B] text-white",
    ctaHref: "/#pilih-mana",
    ctaLabel: "Bingung Pilih?",
    homeHref: "/",
    logo: <GrowBarengLogo />,
    links: [
      { href: "/baca-bareng", label: "Baca Bareng" },
      { href: "/hours-and-miles", label: "Hours & Miles" },
      { href: "/berani-mulai-festival", label: "Berani Mulai" },
      { href: "/volunteer", label: "Volunteer" },
    ],
    mobileBtn: "text-[#141414] border-slate-300 bg-white",
    mobileBg: "bg-white border-slate-200",
  },
  baca: {
    headerBg: "bg-[#E6F6FE]/95",
    border: "border-[#0099EE]/25",
    linkText: "text-[#0A2B4C]/80 hover:text-[#0099EE]",
    linkActive: "text-[#0A2B4C] bg-[#0099EE]/20",
    ctaBg: "bg-[#0A2B4C] hover:bg-[#0099EE] text-white",
    ctaHref: "/30-day-challenge",
    ctaLabel: "Daftar",
    homeHref: "/baca-bareng",
    logo: <BacaBarengLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/30-day-challenge", label: "30 Day Challenge" },
      { href: "/digital-detox", label: "Digital Detox" },
    ],
    mobileBtn: "text-[#0A2B4C] border-[#0099EE]/40 bg-white",
    mobileBg: "bg-[#E6F6FE] border-[#0099EE]/25",
  },
  hours: {
    headerBg: "bg-white/95",
    border: "border-[#FF5C1A]/25",
    linkText: "text-[#1F1F1F]/80 hover:text-[#FF5C1A]",
    linkActive: "text-[#FF5C1A] bg-[#FF5C1A]/12",
    ctaBg: "bg-[#FF5C1A] hover:bg-[#E04A0D] text-white",
    ctaHref: "/hours-and-miles#daftar",
    ctaLabel: "Daftar Event",
    homeHref: "/hours-and-miles",
    logo: <HoursAndMilesLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/hours-and-miles#program", label: "Program" },
      { href: "/hours-and-miles#back-to-nature", label: "Back to Nature" },
    ],
    mobileBtn: "text-[#1F1F1F] border-[#FF5C1A]/35 bg-white",
    mobileBg: "bg-white border-[#FF5C1A]/25",
  },
  festival: {
    headerBg: "bg-[#1E2146]/95",
    border: "border-white/15",
    linkText: "text-white/85 hover:text-[#FFD600]",
    linkActive: "text-[#FFD600] bg-white/15",
    ctaBg: "bg-[#FFD600] hover:bg-[#F2C700] text-[#1E2146]",
    ctaHref: "https://instagram.com/beranimulaifest",
    ctaLabel: "Pantau IG",
    homeHref: "/berani-mulai-festival",
    logo: <BeraniMulaiLogo />,
    links: [
      { href: "/", label: "← Grow Bareng" },
      { href: "/berani-mulai-festival#experience", label: "Experience" },
      { href: "/volunteer", label: "Volunteer" },
    ],
    mobileBtn: "text-white border-white/25 bg-white/10",
    mobileBg: "bg-[#1E2146] border-white/15",
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = getTheme(pathname);
  const config = THEME_CONFIG[theme];
  const isExternalCta = config.ctaHref.startsWith("http");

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
                className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${
                  isActive ? config.linkActive : config.linkText
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {isExternalCta ? (
            <a
              href={config.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`ml-3 px-4 py-2 rounded-xl text-sm font-extrabold whitespace-nowrap transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </a>
          ) : (
            <Link
              href={config.ctaHref}
              className={`ml-3 px-4 py-2 rounded-xl text-sm font-extrabold whitespace-nowrap transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </Link>
          )}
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
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2.2"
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
                className={`block px-4 py-3 rounded-xl text-sm font-bold transition ${
                  isActive ? config.linkActive : config.linkText
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {isExternalCta ? (
            <a
              href={config.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className={`block mt-2 px-4 py-3 rounded-xl text-sm font-extrabold text-center transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </a>
          ) : (
            <Link
              href={config.ctaHref}
              onClick={() => setMenuOpen(false)}
              className={`block mt-2 px-4 py-3 rounded-xl text-sm font-extrabold text-center transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
