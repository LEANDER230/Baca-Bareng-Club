./app/page.tsx:78:33
Type error: Property 'size' does not exist on type 'IntrinsicAttributes'.
> 78 | <GrowBarengLogo size="md" />
```

Ini terjadi karena di `Navbar.tsx` yang baru, komponen logo (`GrowBarengLogo`, `BacaBarengLogo`, dll.) **tidak lagi menerima properti `size`** — sementara di GitHub, file `app/page.tsx` (dan mungkin halaman lama seperti `30-day-challenge` atau `digital-detox`) masih memanggil `<GrowBarengLogo size="md"/>`[cite: 59].

### Solusi Paling Cepat (1 File Saja)
Cukup tambahkan kembali properti opsional `size?: "sm" | "md" | "lg"` ke keempat logo di **`app/components/Navbar.tsx`** supaya semua file lama maupun baru bisa langsung *build* tanpa error.

Buka **`app/components/Navbar.tsx`** di GitHub → klik ikon pensil → **`Ctrl + A`** → **`Delete`** → tempel kode ini → **Commit changes**:

```tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type BrandTheme = "grow" | "baca" | "hours" | "festival";
type LogoProps = { size?: "sm" | "md" | "lg" };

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

export function GrowBarengLogo({ size = "md" }: LogoProps) {
  const badgeClass =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-11 h-11" : "w-9 h-9";
  const iconClass =
    size === "sm" ? "w-5 h-5" : size === "lg" ? "w-7 h-7" : "w-6 h-6";
  const topText =
    size === "sm" ? "text-[13px]" : size === "lg" ? "text-[20px]" : "text-[17px]";
  const bottomText =
    size === "sm" ? "text-[8px]" : size === "lg" ? "text-[12px]" : "text-[10px]";

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`${badgeClass} rounded-full bg-[#262323] flex items-center justify-center shrink-0`}
      >
        <svg className={iconClass} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M8 14L18 5L28 14"
            stroke="#18B98B"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 20.5L18 11L29 20.5"
            stroke="#18B98B"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 26L18 19L25 26"
            stroke="#F4F5E4"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 20.5V31"
            stroke="#F4F5E4"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-black tracking-[0.04em] text-[#18B98B] ${topText}`}>
          GROW
        </span>
        <span className={`font-bold tracking-[0.34em] text-[#262323] mt-0.5 ${bottomText}`}>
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
          fill="#6FD3FA"
          fillOpacity="0.65"
        />
        <path
          d="M4 12.5C4 10.6 5.6 9 7.5 9H32.5C34.4 9 36 10.6 36 12.5V31.5C36 33.4 34.4 35 32.5 35H29.5L26.5 41.5L23.5 35H7.5C5.6 35 4 33.4 4 31.5V12.5Z"
          fill="#49C4F6"
          fillOpacity="0.58"
        />
        <path
          d="M4 12.5C4 10.6 5.6 9 7.5 9H28.5V28.5C28.5 30 27.5 31.3 26.1 31.8L4 35V12.5Z"
          fill="#2AB7F5"
          fillOpacity="0.45"
        />
      </svg>
      <span className={`font-extrabold tracking-tight text-[#0B2D48] whitespace-nowrap ${textClass}`}>
        Baca Bareng <span className="text-[#28A9EB]">Club.</span>
      </span>
    </span>
  );
}

export function HoursAndMilesLogo({ size = "md" }: LogoProps) {
  const badgeClass =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const textClass =
    size === "sm" ? "text-[13px]" : size === "lg" ? "text-[18px]" : "text-[15px]";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      <span
        className={`${badgeClass} rounded-full bg-[#FBB040] flex items-center justify-center shrink-0`}
      >
        <svg className="w-[72%] h-[72%]" viewBox="0 0 36 30" fill="none" aria-hidden="true">
          <path
            d="M4.5 23.5L11.5 9.5C12.3 7.9 14.5 7.9 15.3 9.4L18.2 14.8L21.5 11.4C22.7 10.2 24.7 10.5 25.5 12L31 22.5C31.7 23.8 30.7 25.4 29.2 25.4H6.2C4.7 25.4 3.8 23.8 4.5 23.5Z"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={`font-extrabold tracking-tight text-[#353838] whitespace-nowrap ${textClass}`}>
        Hours <span className="text-[#E85731]">&amp; Miles</span>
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
        <ellipse cx="15" cy="20" rx="12.5" ry="17" stroke="#E85731" strokeWidth="1.3" strokeOpacity="0.6" />
        <ellipse cx="15" cy="20" rx="10" ry="14" stroke="#E85731" strokeWidth="1.4" strokeDasharray="18 3" />
        <ellipse cx="15" cy="20" rx="7.5" ry="10.8" stroke="#FFDE59" strokeWidth="1.4" strokeDasharray="14 2.5" />
        <ellipse cx="15" cy="20" rx="5" ry="7.6" stroke="#E85731" strokeWidth="1.4" strokeDasharray="10 2" />
        <ellipse cx="15" cy="20" rx="2.5" ry="4.2" stroke="#FFDE59" strokeWidth="1.4" />
      </svg>
      <span className={`font-extrabold tracking-tight text-white whitespace-nowrap ${textClass}`}>
        Berani Mulai <span className="text-[#FFDE59]">Fest</span>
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
    border: "border-slate-200/80",
    linkText: "text-slate-600 hover:text-[#128C68]",
    linkActive: "text-[#128C68] bg-[#18B98B]/10",
    ctaBg: "bg-[#262323] hover:bg-[#128C68] text-white",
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
    mobileBtn: "text-[#262323] border-slate-200 bg-slate-50",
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
    ctaHref: "https://instagram.com/beranimulaifest",
    ctaLabel: "Pantau IG",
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
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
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
              className={`ml-3 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </a>
          ) : (
            <Link
              href={config.ctaHref}
              className={`ml-3 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${config.ctaBg}`}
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
          {isExternalCta ? (
            <a
              href={config.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className={`block mt-2 px-4 py-3 rounded-xl text-sm font-bold text-center transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </a>
          ) : (
            <Link
              href={config.ctaHref}
              onClick={() => setMenuOpen(false)}
              className={`block mt-2 px-4 py-3 rounded-xl text-sm font-bold text-center transition ${config.ctaBg}`}
            >
              {config.ctaLabel}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
