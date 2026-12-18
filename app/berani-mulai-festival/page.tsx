"use client";

import React from "react";
import Link from "next/link";

const BOOTH_EXPERIENCES = [
  {
    title: "Tembok Keberanian",
    desc: "Menuliskan langkah yang akan kamu ambil jika berani memulai.",
  },
  {
    title: "Berani Bicara",
    desc: "Ruang melatih keberanian menyampaikan ide dan sudut pandang.",
  },
  {
    title: "Berani Lepas Handphone",
    desc: "Pengalaman hadir penuh tanpa distraksi layar.",
  },
  {
    title: "Berani Bercerita",
    desc: "Sesi berbagi pengalaman mengambil langkah pertama.",
  },
  {
    title: "Berani Bermimpi",
    desc: "Area informasi beasiswa dan pengembangan karier.",
  },
  {
    title: "Berani Berkolaborasi",
    desc: "Pojok kenalan dan membangun koneksi lintas latar belakang.",
  },
];

export default function BeraniMulaiFestivalPage() {
  return (
    <div className="bg-[#292C52] text-white min-h-screen pb-20">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFDE59] mb-4">
          Oktober 2027
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mb-5">
          Closing the gap between intention and action.
        </h1>
        <p className="text-white/75 text-base leading-relaxed max-w-xl mb-8">
          Perayaan tahunan yang mengajak anak muda berhenti menunda dan mulai mengambil langkah
          pertama. Pantau terus Instagram kami untuk jadwal rangkaian Goes to Festival.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="https://instagram.com/beranimulaifest"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-[#FFDE59] hover:bg-[#F5D242] text-[#292C52] text-sm font-bold text-center transition"
          >
            Pantau Instagram @beranimulaifest
          </a>
          <Link
            href="/kolaborasi"
            className="px-6 py-3.5 rounded-2xl border border-white/25 hover:bg-white/10 text-white text-sm font-bold text-center transition"
          >
            Kolaborasi Brand
          </Link>
        </div>
      </section>

      <section id="experience" className="max-w-5xl mx-auto px-4 sm:px-6 pt-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-6">
          Booth Experience
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BOOTH_EXPERIENCES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-[#FFDE59]/60 transition"
            >
              <h3 className="text-base font-bold text-[#FFDE59] mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
