"use client";

import React from "react";

const MENTOR_WA_NUMBER = "6285694057352";

export default function HoursAndMilesPage() {
  const waUrl = `https://wa.me/${MENTOR_WA_NUMBER}?text=${encodeURIComponent(
    "Halo, saya mau tanya info jadwal event Hours & Miles berikutnya."
  )}`;

  return (
    <div className="bg-[#FFF9F0] text-[#353838] min-h-screen pb-20">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-12 sm:pt-20 sm:pb-16">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E85731] mb-4">
          10% Sport • 10% Networking • 80% Have Fun
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mb-4">
          Bergerak santai, pulang bawa teman baru.
        </h1>
        <p className="text-slate-600 text-base leading-relaxed max-w-xl">
          Bukan tentang siapa yang paling cepat, tapi tentang berani mencoba dan menikmati
          perjalanan sehat bersama.
        </p>
      </section>

      <section
        id="program"
        className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-white border border-[#FBB040]/40 rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#E85731]">Mingguan</span>
            <h2 className="text-2xl font-extrabold mt-2 mb-2">
              Running &amp; Networking
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-7">
              Lari santai sepulang kerja yang dipadukan dengan sesi kenalan dan ngobrol santai.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-2xl bg-[#E85731] hover:bg-[#C94422] text-white text-sm font-bold text-center transition"
          >
            Tanya Jadwal Berikutnya
          </a>
        </div>

        <div className="bg-white border border-[#FBB040]/40 rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#E85731]">Bulanan</span>
            <h2 className="text-2xl font-extrabold mt-2 mb-2">
              Back to Nature
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-7">
              One day trip ke alam seperti trekking dan curug untuk melepas penat bersama
              komunitas.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-2xl bg-[#353838] hover:bg-[#1F2222] text-white text-sm font-bold text-center transition"
          >
            Info Trip Back to Nature
          </a>
        </div>
      </section>
    </div>
  );
}
