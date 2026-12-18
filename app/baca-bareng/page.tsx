"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BacaBarengLogo } from "../components/Navbar";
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
    <div className="bg-white text-[#0B2D48] pb-20 overflow-x-hidden">
      <section className="bg-gradient-to-b from-[#BFDAE4]/40 via-[#F4FAFC] to-white pt-8 pb-10 sm:pt-14 sm:pb-14 border-b border-[#BFDAE4]/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0E5A8A] hover:text-[#0B2D48] mb-6 transition"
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
            <BacaBarengLogo size="lg" />
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mb-4">
            Making Reading Cool, Accessible, and Meaningful.
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
            Indonesia memiliki tingkat melek huruf sekitar <strong>96,67%</strong>, tetapi data PISA
            2022 menunjukkan baru <strong>25%</strong> siswa mencapai standar minimum kemampuan
            membaca. Baca Bareng Club hadir bukan hanya untuk mengajak membaca, tetapi memahami dan
            merefleksikan apa yang dibaca.
          </p>

          <div className="inline-flex items-center gap-2 bg-[#FFDE59]/60 text-[#0B2D48] text-xs font-extrabold px-4 py-2 rounded-full">
            <span>@bacabareng.club</span>
            <span>•</span>
            <span>Part of Grow Bareng</span>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <div className="mb-7">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#28A9EB]">
            Program &amp; Pendaftaran
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Pilih Sesi Baca Bareng
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <div className="bg-[#F4FAFC] border-2 border-[#BFDAE4] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="bg-white text-[#0B2D48] text-[11px] font-extrabold px-3 py-1 rounded-full border border-[#BFDAE4]">
                  Online • Zoom
                </span>
                {loadingQuota ? (
                  <span className="inline-flex items-center gap-1.5 bg-white text-slate-400 text-[11px] font-bold px-3 py-1 rounded-full border border-[#BFDAE4] animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    <span>Memuat...</span>
                  </span>
                ) : quota.online.isFull ? (
                  <span className="bg-slate-200 text-slate-700 text-[11px] font-extrabold px-3 py-1 rounded-full">
                    Penuh
                  </span>
                ) : (
                  <span className="bg-[#FFDE59] text-[#0B2D48] text-[11px] font-extrabold px-3 py-1 rounded-full">
                    Sisa {quota.online.remaining} / {quota.online.total} Slot
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold mb-2">
                30 Day Morning Reading Challenge
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Membaca dan <em>journaling</em> setiap jam 05.00 WIB bareng mentor selama 30 hari.
                Dilengkapi <em>leaderboard</em> gamifikasi untuk menjaga konsistensi.
              </p>
            </div>

            <Link
              href="/30-day-challenge"
              className="w-full inline-flex items-center justify-center bg-[#0B2D48] hover:bg-[#143F63] text-white text-sm font-extrabold py-3.5 rounded-2xl transition"
            >
              Daftar 30 Day Challenge
            </Link>
          </div>

          <div className="bg-[#F4FAFC] border-2 border-[#BFDAE4] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="bg-white text-[#0B2D48] text-[11px] font-extrabold px-3 py-1 rounded-full border border-[#BFDAE4]">
                  Offline • 2x / Bulan
                </span>
                {loadingQuota ? (
                  <span className="inline-flex items-center gap-1.5 bg-white text-slate-400 text-[11px] font-bold px-3 py-1 rounded-full border border-[#BFDAE4] animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    <span>Memuat...</span>
                  </span>
                ) : quota.offline.isFull ? (
                  <span className="bg-slate-200 text-slate-700 text-[11px] font-extrabold px-3 py-1 rounded-full">
                    Penuh
                  </span>
                ) : (
                  <span className="bg-[#FFDE59] text-[#0B2D48] text-[11px] font-extrabold px-3 py-1 rounded-full">
                    Sisa {quota.offline.remaining} / {quota.offline.total} Kursi
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold mb-2">
                Digital Detox: Silent Reading
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Sesi membaca buku fisik di Taman Suropati, Jakarta Pusat. Dilengkapi{" "}
                <em>journaling</em>, kartu refleksi, dan permainan seru bersama teman baru.
              </p>
            </div>

            <Link
              href="/digital-detox"
              className="w-full inline-flex items-center justify-center bg-[#0B2D48] hover:bg-[#143F63] text-white text-sm font-extrabold py-3.5 rounded-2xl transition"
            >
              Daftar Digital Detox
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
