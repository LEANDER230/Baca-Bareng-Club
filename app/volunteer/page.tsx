"use client";

import React from "react";
import Link from "next/link";

const MENTOR_WA_NUMBER = "6285694057352";

const FIVE_STAGES = [
  { step: "01", title: "Self Awareness", desc: "Mengenali diri dan arah hidup yang ingin dituju." },
  { step: "02", title: "Self Knowledge", desc: "Membekali diri dengan ilmu dan wawasan yang relevan." },
  { step: "03", title: "Turn Skill to Income", desc: "Mengubah keterampilan menjadi nilai nyata dan bekal masa depan." },
  { step: "04", title: "Healthy Lifestyle", desc: "Menjaga pertumbuhan berkelanjutan lewat fisik dan mental yang sehat." },
  { step: "05", title: "Creating Personal Project", desc: "Melangkah lebih jauh dengan menciptakan karya dan dampak nyata." },
];

const INTERNAL_UNITS = [
  {
    name: "Growth Talk / From The Top Talks",
    tag: "50+ Sesi Webinar",
    desc: "Webinar online dua mingguan bersama praktisi, founders, dan business leaders sekaligus ruang networking sesuai minat.",
  },
  {
    name: "Grow Connect",
    tag: "Offline Meetup",
    desc: "Pertemuan tatap muka dua mingguan bagi individu dengan growth mindset untuk bertukar ide dan memperluas relasi.",
  },
  {
    name: "KAMAR",
    tag: "Kerjasama Bareng HR",
    desc: "Kolaborasi bersama praktisi HR untuk mendukung insight internal tim serta pelaksanaan webinar dan event bersama.",
  },
  {
    name: "PAGAR",
    tag: "Partnership Grow Bareng",
    desc: "Unit kemitraan dengan komunitas, perusahaan, dan gerakan lain untuk saling mendukung dan mendorong dampak positif.",
  },
];

export default function VolunteerPage() {
  const waVolunteerUrl = `https://wa.me/${MENTOR_WA_NUMBER}?text=${encodeURIComponent(
    "Halo tim Grow Bareng, saya tertarik bergabung sebagai volunteer. Boleh info peran yang sedang dibuka?"
  )}`;

  return (
    <div className="bg-white text-[#353838] pb-20 overflow-x-hidden">
      <section className="bg-[#353838] text-white pt-8 pb-12 sm:pt-14 sm:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#8FE0B1] hover:text-white mb-6 transition"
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
            <span>Kembali ke Beranda</span>
          </Link>

          <span className="inline-block bg-[#5A9A77] text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-4">
            Jalur Volunteer &amp; Tim Internal
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mb-4">
            Tumbuh dari Dalam Bersama Tim Grow Bareng
          </h1>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
            Halaman ini khusus untuk kamu yang ingin mengenal struktur ekosistem internal kami dan
            berkontribusi langsung bersama <strong>100+ alumni tim &amp; volunteer</strong> Grow Bareng.
          </p>

          <a
            href={waVolunteerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#5A9A77] hover:bg-[#498263] text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl transition"
          >
            Daftar / Tanya Volunteer
          </a>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-10">
        <div className="mb-7">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#5A9A77]">
            Roadmap Pengembangan Diri
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            5 Tahap Perjalanan Grow Bareng
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {FIVE_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="bg-[#F4F9F6] border border-[#5A9A77]/20 rounded-2xl p-5"
            >
              <span className="inline-block bg-[#5A9A77] text-white text-xs font-extrabold px-2.5 py-0.5 rounded-full mb-3">
                {stage.step}
              </span>
              <h3 className="text-sm font-extrabold text-[#353838] mb-1.5">
                {stage.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {stage.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-4">
        <div className="mb-7">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#00657F]">
            Ekosistem Internal
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Program yang Dikelola Bersama Volunteer
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {INTERNAL_UNITS.map((unit) => (
            <div
              key={unit.name}
              className="bg-white border border-slate-200 rounded-3xl p-6 hover:border-[#5A9A77] transition"
            >
              <span className="inline-block bg-[#00657F]/10 text-[#00657F] text-[11px] font-extrabold px-3 py-1 rounded-full mb-3">
                {unit.tag}
              </span>
              <h3 className="text-lg font-extrabold text-[#353838] mb-1.5">
                {unit.name}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {unit.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
