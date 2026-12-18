"use client";

import React from "react";
import Link from "next/link";
import { BeraniMulaiLogo } from "../components/Navbar";

const BOOTH_EXPERIENCES = [
  {
    title: "Tembok Keberanian",
    desc: "Dinding sticky note untuk menuliskan apa yang akan kamu lakukan jika berani memulai.",
  },
  {
    title: "Berani Bicara",
    desc: "Ruang melatih keberanian menyampaikan pikiran dan sudut pandang.",
  },
  {
    title: "Berani Lepas Handphone",
    desc: "Pengalaman hadir penuh tanpa distraksi layar.",
  },
  {
    title: "Berani Bercerita",
    desc: "Sesi berbagi pengalaman dan perjalanan berani mengambil langkah pertama.",
  },
  {
    title: "Berani Bermimpi",
    desc: "Area informasi peluang beasiswa dan pengembangan karier.",
  },
  {
    title: "Berani Berkolaborasi",
    desc: "Pojok kenalan dan membangun koneksi baru lintas latar belakang.",
  },
];

export default function BeraniMulaiFestivalPage() {
  return (
    <div className="bg-white text-[#353838] pb-20 overflow-x-hidden">
      <section className="bg-[#292C52] text-white pt-8 pb-12 sm:pt-14 sm:pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FFDE59] hover:text-white mb-6 transition"
          >
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Kembali ke Grow Bareng</span>
          </Link>

          <div className="bg-white/95 inline-block px-4 py-2.5 rounded-2xl mb-5">
            <BeraniMulaiLogo size="md" />
          </div>

          <div className="block mb-4">
            <span className="inline-block bg-[#E85731] text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full">
              Oktober 2027 • @beranimulaifest
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mb-4">
            Closing the Gap Between Intention and Action.
          </h1>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-2xl mb-7">
            Perayaan tahunan dari Grow Bareng untuk membantu sebanyak mungkin anak muda berhenti
            menunda dan mulai mengambil langkah pertama.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/kolaborasi"
              className="bg-[#FFDE59] hover:bg-[#F5D242] text-[#292C52] font-extrabold text-sm px-6 py-3.5 rounded-2xl text-center transition"
            >
              Kolaborasi Brand &amp; Sponsor
            </Link>
            <Link
              href="/volunteer"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/25 font-extrabold text-sm px-6 py-3.5 rounded-2xl text-center transition"
            >
              Ikut Panitia / Volunteer
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          <div className="bg-[#FBF4F2] border border-[#E85731]/25 rounded-3xl p-6 sm:p-7">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E85731]">
              Rangkaian 01
            </span>
            <h2 className="text-xl font-extrabold text-[#292C52] mt-1 mb-2">
              Goes to Berani Mulai Festival
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rangkaian kegiatan rutin bulanan menuju puncak festival untuk menjaga energi
              komunitas dan membangun dampak berkelanjutan.
            </p>
          </div>

          <div className="bg-[#FBF4F2] border border-[#E85731]/25 rounded-3xl p-6 sm:p-7">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E85731]">
              Rangkaian 02
            </span>
            <h2 className="text-xl font-extrabold text-[#292C52] mt-1 mb-2">
              Puncak Festival (Hari H)
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Perayaan tahunan yang menghadirkan pengalaman interaktif, diskusi, dan ruang berani
              bertindak bersama ribuan anak muda.
            </p>
          </div>
        </div>

        <div className="mb-6">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#E85731]">
            Pengalaman Utama
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#292C52] mt-1">
            Booth Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BOOTH_EXPERIENCES.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-[#E85731] transition"
            >
              <h3 className="text-base font-extrabold text-[#292C52] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
