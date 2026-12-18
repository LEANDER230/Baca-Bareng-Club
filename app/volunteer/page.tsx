"use client";

import React, { useState } from "react";
import Link from "next/link";

const QUIZ_OPTIONS = [
  {
    id: "reading-online",
    label: "Bangun kebiasaan baca rutin dari rumah",
    resultTitle: "30 Day Morning Reading Challenge",
    resultBrand: "Baca Bareng Club",
    resultDesc:
      "Cocok untuk kamu yang ingin konsisten membaca dan journaling bareng setiap jam 05.00 WIB secara online.",
    href: "/30-day-challenge",
    cta: "Lihat 30 Day Challenge",
    accent: "border-[#BFDAE4] bg-[#F4FAFC] text-[#0B2D48]",
    btn: "bg-[#0B2D48] text-white hover:bg-[#163F62]",
  },
  {
    id: "reading-offline",
    label: "Lepas HP sejenak & baca buku di taman",
    resultTitle: "Digital Detox: Silent Reading",
    resultBrand: "Baca Bareng Club",
    resultDesc:
      "Sesi membaca buku fisik di Taman Suropati, lengkap dengan refleksi dan kenalan baru.",
    href: "/digital-detox",
    cta: "Lihat Digital Detox",
    accent: "border-[#BFDAE4] bg-[#F4FAFC] text-[#0B2D48]",
    btn: "bg-[#0B2D48] text-white hover:bg-[#163F62]",
  },
  {
    id: "sport",
    label: "Olahraga santai, trip alam & networking",
    resultTitle: "Hours & Miles",
    resultBrand: "Sport & Networking",
    resultDesc:
      "10% Sport, 10% Networking, 80% Have Fun. Lari santai mingguan dan trip alam bulanan.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
    accent: "border-[#FBB040]/60 bg-[#FFF9F0] text-[#353838]",
    btn: "bg-[#E85731] text-white hover:bg-[#C94422]",
  },
  {
    id: "festival",
    label: "Datang ke festival tahunan & pengalaman baru",
    resultTitle: "Berani Mulai Festival",
    resultBrand: "Annual Festival",
    resultDesc:
      "Perayaan tahunan yang menghadirkan booth interaktif, Tembok Keberanian, dan ruang memulai langkah pertama.",
    href: "/berani-mulai-festival",
    cta: "Buka Berani Mulai Festival",
    accent: "border-[#292C52]/20 bg-[#292C52] text-white",
    btn: "bg-[#FFDE59] text-[#292C52] hover:bg-[#F5D242]",
  },
];

export default function HomePage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = QUIZ_OPTIONS.find((item) => item.id === selectedId) ?? null;

  return (
    <div className="bg-white text-[#353838] pb-20 overflow-x-hidden">
      {/* 1. HERO CLEAN GROW BARENG */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-24 sm:pb-24 text-center">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#5A9A77] mb-5">
          Grow Bareng
        </p>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#232626] max-w-3xl mx-auto mb-6">
          Berani mulai, tumbuh bareng.
        </h1>

        <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-9">
          Ekosistem komunitas pengembangan diri anak muda—dari literasi, olahraga santai, hingga
          festival keberanian.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#ekosistem"
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#5A9A77] hover:bg-[#498263] text-white font-bold text-sm transition"
          >
            Jelajahi Komunitas
          </a>
          <a
            href="#pilih-mana"
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl border border-slate-200 hover:border-[#5A9A77] text-[#353838] font-bold text-sm transition"
          >
            Bingung Pilih yang Mana?
          </a>
        </div>

        {/* ANGKA RINGKAS */}
        <div className="grid grid-cols-3 gap-6 max-w-md mx-auto mt-14 pt-8 border-t border-slate-100">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#232626]">15K+</p>
            <p className="text-xs text-slate-500 mt-1">Followers</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#5A9A77]">4,8/5</p>
            <p className="text-xs text-slate-500 mt-1">Kepuasan</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#232626]">100+</p>
            <p className="text-xs text-slate-500 mt-1">Alumni Tim</p>
          </div>
        </div>
      </section>

      {/* 2. TIGA KOMUNITAS / IP UTAMA */}
      <section id="ekosistem" className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#232626] tracking-tight">
            Tiga Ruang Tumbuh Kami
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Klik salah satu untuk masuk ke halaman dan identitas brand-nya masing-masing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* BACA BARENG */}
          <Link
            href="/baca-bareng"
            className="group rounded-3xl border border-slate-200 hover:border-[#28A9EB] bg-white p-7 flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#28A9EB] mb-5" />
              <h3 className="text-xl font-extrabold text-[#232626] mb-2">
                Baca Bareng Club
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Kebiasaan membaca pagi secara online dan sesi silent reading offline tanpa gadget.
              </p>
            </div>
            <span className="mt-7 inline-block text-sm font-bold text-[#0B2D48] group-hover:translate-x-1 transition-transform">
              Buka Baca Bareng Club →
            </span>
          </Link>

          {/* HOURS & MILES */}
          <Link
            href="/hours-and-miles"
            className="group rounded-3xl border border-slate-200 hover:border-[#E85731] bg-white p-7 flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FBB040] mb-5" />
              <h3 className="text-xl font-extrabold text-[#232626] mb-2">
                Hours &amp; Miles
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Lari santai, trip alam bulanan, dan networking tanpa tekanan.
              </p>
            </div>
            <span className="mt-7 inline-block text-sm font-bold text-[#E85731] group-hover:translate-x-1 transition-transform">
              Buka Hours &amp; Miles →
            </span>
          </Link>

          {/* BERANI MULAI FESTIVAL */}
          <Link
            href="/berani-mulai-festival"
            className="group rounded-3xl border border-slate-200 hover:border-[#292C52] bg-white p-7 flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#292C52] mb-5" />
              <h3 className="text-xl font-extrabold text-[#232626] mb-2">
                Berani Mulai Festival
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Perayaan tahunan dengan pengalaman interaktif untuk menjembatani niat dan aksi.
              </p>
            </div>
            <span className="mt-7 inline-block text-sm font-bold text-[#292C52] group-hover:translate-x-1 transition-transform">
              Buka Berani Mulai Fest →
            </span>
          </Link>
        </div>
      </section>

      {/* 3. KUIS SINGKAT: BINGUNG PILIH YANG MANA? */}
      <section id="pilih-mana" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="bg-[#F6FAF7] border border-[#5A9A77]/20 rounded-3xl p-6 sm:p-10">
          <div className="max-w-xl mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5A9A77] mb-2">
              Rekomendasi Cepat
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#232626]">
              Bingung cocok masuk yang mana?
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Pilih yang paling sesuai dengan kebutuhanmu saat ini.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {QUIZ_OPTIONS.map((option) => {
              const active = selectedId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedId(option.id)}
                  className={`text-left px-5 py-4 rounded-2xl border text-sm font-semibold transition ${
                    active
                      ? "bg-[#5A9A77] border-[#5A9A77] text-white"
                      : "bg-white border-slate-200 text-[#353838] hover:border-[#5A9A77]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {selected && (
            <div
              className={`mt-6 rounded-2xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${selected.accent}`}
            >
              <div className="max-w-lg">
                <p className="text-xs font-bold opacity-75 mb-1">
                  Rekomendasi: {selected.resultBrand}
                </p>
                <h3 className="text-lg font-extrabold mb-1">
                  {selected.resultTitle}
                </h3>
                <p className="text-sm opacity-85 leading-relaxed">
                  {selected.resultDesc}
                </p>
              </div>
              <Link
                href={selected.href}
                className={`shrink-0 px-5 py-3 rounded-xl text-sm font-bold text-center transition ${selected.btn}`}
              >
                {selected.cta}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 4. KOLABORATOR */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400 mb-6">
          Pernah Berkolaborasi Dengan
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-y-4 gap-x-6 items-center text-sm font-bold text-slate-400">
          {[
            "Gramedia Digital",
            "English Academy",
            "MySkill",
            "Lemonilo",
            "Ruangguru",
            "Finetiks",
            "Cressida",
            "Somethinc",
            "Campina",
            "Glico",
          ].map((brand) => (
            <span key={brand} className="py-1">
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* 5. PINTU VOLUNTEER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <div className="border-t border-slate-200 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#232626]">
              Ingin ikut berkontribusi di balik layar?
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Kenali ekosistem internal dan cara bergabung sebagai volunteer Grow Bareng.
            </p>
          </div>
          <Link
            href="/volunteer"
            className="shrink-0 px-5 py-3 rounded-2xl border border-[#353838] hover:bg-[#353838] hover:text-white text-[#353838] text-sm font-bold transition"
          >
            Lihat Halaman Volunteer
          </Link>
        </div>
      </section>
    </div>
  );
}
