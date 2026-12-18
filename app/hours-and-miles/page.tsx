"use client";

import React from "react";
import Link from "next/link";
import { HoursAndMilesLogo } from "../components/Navbar";

const MENTOR_WA_NUMBER = "6285694057352";

export default function HoursAndMilesPage() {
  const waUrl = `https://wa.me/${MENTOR_WA_NUMBER}?text=${encodeURIComponent(
    "Halo tim Grow Bareng, saya mau tanya info jadwal dan pendaftaran event Hours & Miles berikutnya."
  )}`;

  return (
    <div className="bg-white text-[#353838] pb-20 overflow-x-hidden">
      <section className="bg-gradient-to-b from-[#FBB040]/25 via-[#FFF9F0] to-white pt-8 pb-10 sm:pt-14 sm:pb-16 border-b border-[#FBB040]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#C94422] hover:text-[#353838] mb-6 transition"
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

          <div className="mb-5">
            <HoursAndMilesLogo size="lg" />
          </div>

          <span className="inline-block bg-[#E85731] text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-4">
            10% Sport • 10% Networking • 80% Have Fun
          </span>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
            Ruang bergerak santai untuk membangun kebiasaan sehat dan pertemanan baru melalui
            olahraga. Bukan tentang siapa yang paling cepat, tapi tentang berani mencoba dan
            menikmati perjalanan bersama.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold">
            <span className="bg-[#FBB040]/25 text-[#9A3412] px-3.5 py-1.5 rounded-full">
              @hoursnmiles
            </span>
            <span className="bg-white border border-[#FBB040]/50 text-[#353838] px-3.5 py-1.5 rounded-full">
              50+ Peserta / Event
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-10">
          <div className="bg-[#FFF9F0] border-2 border-[#FBB040]/50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-[#E85731]/10 text-[#C94422] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Agenda Mingguan
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold mb-2">
                Running &amp; Networking
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Lari santai bersama sepulang jam kerja yang memadukan aktivitas olahraga ringan
                dengan ruang kenalan dan ngobrol santai antar peserta.
              </p>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center bg-[#E85731] hover:bg-[#C94422] text-white text-sm font-extrabold py-3.5 rounded-2xl transition"
            >
              Tanya Jadwal Running &amp; Networking
            </a>
          </div>

          <div className="bg-[#FFF9F0] border-2 border-[#FBB040]/50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-[#FF66C4]/15 text-[#9D174D] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Agenda Bulanan
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold mb-2">
                Back to Nature
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                <em>One day trip</em> ke alam (seperti curug, jalur trekking, atau sungai) untuk
                menyegarkan pikiran, eksplorasi hal baru, dan menikmati waktu bersama komunitas.
              </p>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center bg-[#353838] hover:bg-[#1F2222] text-white text-sm font-extrabold py-3.5 rounded-2xl transition"
            >
              Info Trip Back to Nature
            </a>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 text-center">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#E85731] mb-2">
            Kenapa Hours &amp; Miles Lahir?
          </p>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Berawal dari survei internal yang menunjukkan <strong>81%</strong> anggota Grow Bareng
            ingin bertemu langsung dan mulai hidup lebih sehat. Validasi pertama berupa trekking
            bareng 25 peserta bersama Lemonilo langsung <em>sold out</em> dalam hitungan jam.
          </p>
        </div>
      </section>
    </div>
  );
}
