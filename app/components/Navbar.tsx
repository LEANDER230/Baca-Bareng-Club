"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function GrowBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const iconClass =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-11 h-11" : "w-8 h-8";
  const topText =
    size === "sm" ? "text-xs" : size === "lg" ? "text-lg" : "text-sm";
  const bottomText =
    size === "sm" ? "text-[9px]" : size === "lg" ? "text-xs" : "text-[10px]";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      <svg className={`${iconClass} shrink-0`} viewBox="0 0 36 36" fill="none">
        <path
          d="M18 4L8.5 13.5M18 4L27.5 13.5"
          stroke="#5A9A77"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 11.5L7.5 21.5M18 11.5L28.5 21.5"
          stroke="#5A9A77"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 19L9 28M18 19L27 28"
          stroke="#5A9A77"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 10V32"
          stroke="#5A9A77"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-black tracking-[0.06em] text-[#5A9A77] ${topText}`}>
          GROW
        </span>
        <span className={`font-bold tracking-[0.22em] text-[#5A9A77] mt-0.5 ${bottomText}`}>
          BARENG
        </span>
      </span>
    </span>
  );
}

export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const iconClass =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-11 h-11" : "w-9 h-9";
  const textClass =
    size === "sm" ? "text-[11px]" : size === "lg" ? "text-base" : "text-xs";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      <svg className={`${iconClass} shrink-0`} viewBox="0 0 40 44" fill="none">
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
      <span className={`font-extrabold text-[#0B2D48] leading-[1.08] tracking-tight ${textClass}`}>
        <span className="block">Baca</span>
        <span className="block">Bareng</span>
        <span className="block">Club.</span>
      </span>
    </span>
  );
}

export function HoursAndMilesLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const badgeClass =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-11 h-11" : "w-9 h-9";
  const textClass =
    size === "sm" ? "text-[11px]" : size === "lg" ? "text-base" : "text-xs";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      <span
        className={`${badgeClass} rounded-full bg-[#FBB040] flex items-center justify-center shrink-0`}
      >
        <svg className="w-[72%] h-[72%]" viewBox="0 0 36 30" fill="none">
          <path
            d="M4.5 23.5L11.5 9.5C12.3 7.9 14.5 7.9 15.3 9.4L18.2 14.8L21.5 11.4C22.7 10.2 24.7 10.5 25.5 12L31 22.5C31.7 23.8 30.7 25.4 29.2 25.4H6.2C4.7 25.4 3.8 23.8 4.5 23.5Z"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={`font-extrabold text-[#353838] leading-[1.08] tracking-tight ${textClass}`}>
        <span className="block">Hours</span>
        <span className="block">And Miles</span>
      </span>
    </span>
  );
}

export function BeraniMulaiLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const iconClass =
    size === "sm" ? "w-6 h-8" : size === "lg" ? "w-9 h-12" : "w-7 h-9";
  const textClass =
    size === "sm" ? "text-[11px]" : size === "lg" ? "text-base" : "text-xs";

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      <svg className={`${iconClass} shrink-0`} viewBox="0 0 30 40" fill="none">
        <ellipse cx="15" cy="20" rx="12.5" ry="17" stroke="#E85731" strokeWidth="1.2" strokeOpacity="0.45" />
        <ellipse cx="15" cy="20" rx="10" ry="14" stroke="#E85731" strokeWidth="1.3" strokeDasharray="18 3" />
        <ellipse cx="15" cy="20" rx="7.5" ry="10.8" stroke="#E85731" strokeWidth="1.4" strokeDasharray="14 2.5" />
        <ellipse cx="15" cy="20" rx="5" ry="7.6" stroke="#E85731" strokeWidth="1.4" strokeDasharray="10 2" />
        <ellipse cx="15" cy="20" rx="2.5" ry="4.2" stroke="#E85731" strokeWidth="1.4" />
      </svg>
      <span className={`font-extrabold text-[#E85731] leading-[1.06] tracking-tight ${textClass}`}>
        <span className="block">Berani</span>
        <span className="block">Mulai</span>
        <span className="block">Festival</span>
      </span>
    </span>
  );
}

const NAV_LINKS = [
  { href: "/baca-bareng", label: "Baca Bareng" },
  { href: "/hours-and-miles", label: "Hours & Miles" },
  { href: "/berani-mulai-festival", label: "Berani Mulai Fest" },
  { href: "/volunteer", label: "Volunteer" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#5A9A77]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" onClick={() => setMenuOpen(false)} className="shrink-0">
          <GrowBarengLogo size="md" />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${
                  isActive
                    ? "bg-[#5A9A77]/15 text-[#2D6246]"
                    : "text-[#353838]/80 hover:bg-[#5A9A77]/10 hover:text-[#2D6246]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/kolaborasi"
            className="ml-2 px-4 py-2 rounded-xl bg-[#5A9A77] hover:bg-[#498263] text-white text-sm font-extrabold whitespace-nowrap transition shadow-xs"
          >
            Kolaborasi
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Buka menu navigasi"
          className="md:hidden w-10 h-10 rounded-xl border border-[#5A9A77]/20 bg-[#F4F9F6] text-[#353838] flex items-center justify-center shrink-0"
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

      {/* MOBILE DROPDOWN */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#5A9A77]/15 bg-white px-4 py-3 space-y-1.5 shadow-lg">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-2xl text-sm font-bold transition ${
                  isActive
                    ? "bg-[#5A9A77]/15 text-[#2D6246]"
                    : "text-[#353838] hover:bg-[#F4F9F6]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/kolaborasi"
            onClick={() => setMenuOpen(false)}
            className="block mt-2 px-4 py-3 rounded-2xl bg-[#5A9A77] text-white text-sm font-extrabold text-center transition"
          >
            Kolaborasi Brand
          </Link>
        </div>
      )}
    </header>
  );
}
