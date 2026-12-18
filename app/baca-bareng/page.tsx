"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchQuota } from "../lib/submitRegistration";

export default function BacaBarengPage() {
  const [quota, setQuota] = useState({
    online: { total: 50, remaining: 50, isFull: false },
    offline: { total: 20, remaining: 20, isFull: false },
  });
  const [loadingQuota, setLoadingQuota] = useState(true);

  useEffect(() => {
    fetchQuota()
      .then((data) => {
        if (data?.online && data?.offline) {
          setQuota(data);
        }
      })
      .finally(() => {
        setLoadingQuota(false);
      });
  }, []);

  return (
    <div className="bg-[#F4FAFC] text-[#0B2D48] min-h-screen pb-20">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-12 sm:pt-20 sm:pb-16">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mb-4">
          Making Reading Cool, Accessible, and Meaningful.
        </h1>
        <p className="text-[#0B2D48]/70 text-base leading-relaxed max-w-xl">
          Bukan sekadar mengajak membaca, tetapi membantu memahami dan merefleksikan apa yang
          dibaca bersama komunitas.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#BFDAE4] rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="text-xs font-bold text-[#28A9EB]">Online • Zoom</span>
              {loadingQuota ? (
                <span className="text-xs font-semibold text-slate-400 animate-pulse">
                  Memuat kuota...
                </span>
              ) : quota.online.isFull ? (
                <span className="text-xs font-bold text-slate-500">Penuh</span>
              ) : (
                <span className="text-xs font-bold bg-[#FFDE59] text-[#0B2D48] px-3 py-1 rounded-full">
                  Sisa {quota.online.remaining} Slot
                </span>
              )}
            </div>

            <h2 className="text-2xl font-extrabold mb-2">
              30 Day Morning Reading Challenge
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-7">
              Membaca dan journaling setiap jam 05.00 WIB bareng mentor selama 30 hari dengan
              sistem leaderboard.
            </p>
          </div>

          <Link
            href="/30-day-challenge"
            className="w-full py-3.5 rounded-2xl bg-[#0B2D48] hover:bg-[#163F62] text-white text-sm font-bold text-center transition"
          >
            Daftar 30 Day Challenge
          </Link>
        </div>

        <div className="bg-white border border-[#BFDAE4] rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="text-xs font-bold text-[#28A9EB]">Offline • 2x / Bulan</span>
              {loadingQuota ? (
                <span className="text-xs font-semibold text-slate-400 animate-pulse">
                  Memuat kuota...
                </span>
              ) : quota.offline.isFull ? (
                <span className="text-xs font-bold text-slate-500">Penuh</span>
              ) : (
                <span className="text-xs font-bold bg-[#FFDE59] text-[#0B2D48] px-3 py-1 rounded-full">
                  Sisa {quota.offline.remaining} Kursi
                </span>
              )}
            </div>

            <h2 className="text-2xl font-extrabold mb-2">
              Digital Detox: Silent Reading
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-7">
              Membaca buku fisik di Taman Suropati, Jakarta Pusat, lengkap dengan refleksi dan
              obrolan santai tanpa gadget.
            </p>
          </div>

          <Link
            href="/digital-detox"
            className="w-full py-3.5 rounded-2xl bg-[#0B2D48] hover:bg-[#163F62] text-white text-sm font-bold text-center transition"
          >
            Daftar Digital Detox
          </Link>
        </div>
      </section>
    </div>
  );
}
