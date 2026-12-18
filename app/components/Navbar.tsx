"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function GrowBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const iconSize =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const textSize =
    size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base";

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`${iconSize} rounded-xl bg-[#5A9A77] text-white flex items-center justify-center shadow-xs shrink-0`}
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 4L6 11H10L7 16H17L14 11H18L12 4Z"
            fill="currentColor"
          />
          <rect x="11" y="16" width="2" height="4" rx="1" fill="currentColor" />
        </svg>
      </span>
      <span className={`font-extrabold tracking-tight text-[#353838] leading-none ${textSize}`}>
        GROW <span className="text-[#5A9A77]">BARENG</span>
      </span>
    </span>
  );
}

// Dipertahankan agar halaman lama (Baca Bareng Club) yang mengimpor BacaBarengLogo tidak error
export function BacaBarengLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const iconSize =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const textSize =
    size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base";

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`${iconSize} rounded-xl bg-[#BFDAE4] text-[#0B2D48] flex items-center justify-center shadow-xs shrink-0`}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 6.5C4 5.67157 4.67157 5 5.5 5H11C12.1046 5 13 5.89543 13 7V19C12.4 18.4 11.7 18 10.8 18H5.5C4.67157 18 4 17.3284 4 16.5V6.5Z"
            fill="currentColor"
          />
          <path
            d="M20 6.5C20 5.67157 19.3284 5 18.5 5H13V19C13.6 18.4 14.3 18 15.2 18H18.5C19.3284 18 20 17.3284 20 16.5V6.5Z"
            fill="currentColor"
            fillOpacity="0.45"
          />
        </svg>
      </span>
      <span className={`font-extrabold tracking-tight text-[#0B2D48] leading-none ${textSize}`}>
        Baca Bareng <span className="text-[#28A9EB]">Club.</span>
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
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#5A9A77]/15">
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
