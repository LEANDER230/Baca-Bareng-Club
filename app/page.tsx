"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  GrowBarengLogo,
  BacaBarengLogo,
  HoursAndMilesLogo,
  BeraniMulaiLogo,
} from "./components/Navbar";
import { fetchQuota } from "./lib/submitRegistration";

export default function HomePage() {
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

  const totalBbcRemaining =
    (quota?.online?.remaining ?? 0) + (quota?.offline?.remaining ?? 0);

  return (
    <div className="bg-white text-[#353838] pb-16 sm:pb-24 overflow-x-hidden">
      {/* 1. HERO SECTION GROW BARENG */}
      <section className="relative bg-gradient-to-b from-[#EDF6F0] via-[#F7FBF8] to-white pt-8 pb-10 sm:pt-14 sm:pb-16 border-b border-[#5A9A77]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 min-w-0">
            <span className="inline-flex items-center gap-2 bg-[#5A9A77]/15 text-[#2D6246] text-xs font-extrabold px-3.5 py-1.5 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#5A9A77] animate-pulse" />
              <span>Ekosistem Self-Development Anak Muda</span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#353838] leading-[1.14] tracking-tight mb-4">
              Berani Mulai, <br />
              Tumbuh Bareng, <br />
              <span className="text-[#5A9A77]">Berdampak Bersama.</span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-lg leading-relaxed max-w-xl mb-6 sm:mb-8">
              Satu pintu untuk seluruh ruang tumbuh <strong>Grow Bareng</strong>. Mulai dari
              membangun kebiasaan membaca, olahraga santai &amp; <em>networking</em>, hingga
              festival keberanian tahunan.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#pilih-ip"
                className="bg-[#5A9A77] hover:bg-[#498263] text-white font-extrabold px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl shadow-lg shadow-[#5A9A77]/25 transition text-center text-sm sm:text-base"
              >
                Jelajahi Program &amp; Daftar
              </a>
              <Link
                href="/volunteer"
                className="bg-white hover:bg-[#F4F9F6] text-[#353838] border border-[#5A9A77]/30 font-extrabold px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl transition text-center text-sm sm:text-base"
              >
                Gabung Jadi Volunteer
              </Link>
            </div>
          </div>

          {/* KARTU RINGKASAN EKOSISTEM */}
          <div className="lg:col-span-5 min-w-0">
            <div className="bg-white rounded-3xl border border-[#5A9A77]/20 shadow-lg shadow-[#5A9A77]/10 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 mb-5">
                <GrowBarengLogo size="md" />
                <span className="text-[11px] font-extrabold text-[#00657F] bg-[#00657F]/10 px-3 py-1 rounded-full whitespace-nowrap">
                  Sejak 2022
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-[#353838] mb-2">
                Ruang Aman untuk Berani Mulai
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Kami percaya pengembangan diri bukan tentang menjadi sempurna, melainkan tentang
                berani memulai dan konsisten bertumbuh bersama komunitas yang suportif.
              </p>

              <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-100 text-center">
                <div className="bg-[#F4F9F6] rounded-2xl py-3 px-2">
                  <span className="block text-base sm:text-xl font-extrabold text-[#353838]">
                    15K+
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 mt-0.5 block">
                    IG Followers
                  </span>
                </div>
                <div className="bg-[#F4F9F6] rounded-2xl py-3 px-2">
                  <span className="block text-base sm:text-xl font-extrabold text-[#5A9A77]">
                    4,8/5
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 mt-0.5 block">
                    Kepuasan
                  </span>
                </div>
                <div className="bg-[#F4F9F6] rounded-2xl py-3 px-2">
                  <span className="block text-base sm:text-xl font-extrabold text-[#00657F]">
                    100+
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 mt-0.5 block">
                    Alumni Tim
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PILIH IP / RUANG TUMBUH (JALUR PESERTA) */}
      <section id="pilih-ip" className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-10">
        <div className="max-w-2xl mb-7 sm:mb-10">
          <span className="text-[#5A9A77] font-extrabold text-xs sm:text-sm uppercase tracking-wider">
            Ekosistem Grow Bareng
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#353838] mt-1 mb-2 leading-tight">
            Pilih Pengalaman yang Kamu Butuhkan
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Setiap komunitas punya warna dan aktivitasnya sendiri. Pilih satu untuk melihat jadwal,
            informasi lengkap, dan pendaftaran.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* IP 1: BACA BARENG CLUB */}
          <div className="group bg-[#F4FAFC] border-2 border-[#BFDAE4] hover:border-[#28A9EB] rounded-3xl p-6 flex flex-col justify-between transition-all shadow-xs hover:shadow-lg hover:shadow-[#BFDAE4]/40">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="bg-white text-[#0B2D48] text-[11px] font-extrabold px-3 py-1 rounded-full border border-[#BFDAE4]">
                  Literasi &amp; Kenal Diri
                </span>
                {loadingQuota ? (
                  <span className="inline-flex items-center gap-1.5 bg-white text-slate-400 text-[11px] font-bold px-3 py-1 rounded-full border border-[#BFDAE4] animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    <span>Memuat kuota</span>
                  </span>
                ) : (
                  <span className="bg-[#FFDE59] text-[#0B2D48] text-[11px] font-extrabold px-3 py-1 rounded-full">
                    {totalBbcRemaining > 0 ? `${totalBbcRemaining} Slot/Kursi` : "Cek Batch"}
                  </span>
                )}
              </div>

              <div className="mb-3">
                <BacaBarengLogo size="md" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                Membangun kebiasaan membaca dan refleksi diri lewat{" "}
                <strong>30 Day Challenge</strong> (online jam 05.00 WIB) dan{" "}
                <strong>Digital Detox</strong> (offline di Taman Suropati).
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#BFDAE4]/60">
              <Link
                href="/baca-bareng"
                className="w-full inline-flex items-center justify-center bg-[#0B2D48] hover:bg-[#143F63] text-white text-xs sm:text-sm font-extrabold py-3 px-4 rounded-2xl transition"
              >
                Buka Baca Bareng Club
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/30-day-challenge"
                  className="text-center bg-white hover:bg-[#E8F7FF] text-[#0B2D48] border border-[#BFDAE4] text-[11px] font-extrabold py-2 px-2 rounded-xl transition"
                >
                  30 Day Challenge
                </Link>
                <Link
                  href="/digital-detox"
                  className="text-center bg-white hover:bg-[#E8F7FF] text-[#0B2D48] border border-[#BFDAE4] text-[11px] font-extrabold py-2 px-2 rounded-xl transition"
                >
                  Digital Detox
                </Link>
              </div>
            </div>
          </div>

          {/* IP 2: HOURS & MILES */}
          <div className="group bg-[#FFF9F0] border-2 border-[#FBB040]/50 hover:border-[#E85731] rounded-3xl p-6 flex flex-col justify-between transition-all shadow-xs hover:shadow-lg hover:shadow-[#FBB040]/25">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="bg-white text-[#9A3412] text-[11px] font-extrabold px-3 py-1 rounded-full border border-[#FBB040]/60">
                  Sport &amp; Networking
                </span>
                <span className="bg-[#FBB040]/25 text-[#9A3412] text-[11px] font-extrabold px-3 py-1 rounded-full">
                  50+ Peserta/Event
                </span>
              </div>

              <div className="mb-3">
                <HoursAndMilesLogo size="md" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                <em>10% Sport, 10% Networking, 80% Have Fun.</em> Ruang bergerak santai melalui{" "}
                <strong>Running &amp; Networking</strong> mingguan dan trip alam{" "}
                <strong>Back to Nature</strong>.
              </p>
            </div>

            <div className="pt-4 border-t border-[#FBB040]/40">
              <Link
                href="/hours-and-miles"
                className="w-full inline-flex items-center justify-center bg-[#E85731] hover:bg-[#C94422] text-white text-xs sm:text-sm font-extrabold py-3 px-4 rounded-2xl transition"
              >
                Lihat Hours &amp; Miles
              </Link>
            </div>
          </div>

          {/* IP 3: BERANI MULAI FESTIVAL */}
          <div className="group bg-[#FBF4F2] border-2 border-[#292C52]/20 hover:border-[#E85731] rounded-3xl p-6 flex flex-col justify-between transition-all shadow-xs hover:shadow-lg hover:shadow-[#292C52]/15">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="bg-[#292C52] text-[#FFDE59] text-[11px] font-extrabold px-3 py-1 rounded-full">
                  Annual Festival
                </span>
                <span className="bg-[#E85731]/15 text-[#B93818] text-[11px] font-extrabold px-3 py-1 rounded-full">
                  Oktober 2027
                </span>
              </div>

              <div className="mb-3">
                <BeraniMulaiLogo size="md" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                Perayaan tahunan untuk menjembatani jarak antara niat dan aksi. Menghadirkan{" "}
                <strong>Tembok Keberanian</strong>, <em>booth experience</em>, dan rangkaian{" "}
                <em>Goes to Festival</em>.
              </p>
            </div>

            <div className="pt-4 border-t border-[#292C52]/15">
              <Link
                href="/berani-mulai-festival"
                className="w-full inline-flex items-center justify-center bg-[#292C52] hover:bg-[#1D203D] text-white text-xs sm:text-sm font-extrabold py-3 px-4 rounded-2xl transition"
              >
                Lihat Berani Mulai Fest
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PAST COLLABORATORS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-10">
        <div className="bg-[#F7FBF8] border border-[#5A9A77]/20 rounded-3xl p-6 sm:p-10 text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#5A9A77] mb-6">
            Brand &amp; Komunitas yang Pernah Berkolaborasi
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 items-center justify-items-center mb-7">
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
              <div
                key={brand}
                className="w-full h-12 sm:h-14 px-3 rounded-2xl bg-white border border-[#5A9A77]/15 flex items-center justify-center text-center"
              >
                <span className="text-xs sm:text-sm font-extrabold text-[#353838]/85 truncate">
                  {brand}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/kolaborasi"
            className="inline-flex items-center justify-center bg-[#00657F] hover:bg-[#004F64] text-white text-xs sm:text-sm font-extrabold px-6 py-3 rounded-2xl transition"
          >
            Ajukan Kolaborasi Brand
          </Link>
        </div>
      </section>

      {/* 4. PINTU KHUSUS VOLUNTEER & EKOSISTEM INTERNAL */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-2">
        <div className="bg-[#353838] text-white rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-block bg-[#5A9A77] text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
              Untuk Calon Tim &amp; Volunteer
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug mb-2">
              Ingin Tahu Lebih Dalam Dapur Grow Bareng?
            </h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              Pelajari 5 tahap perjalanan Grow Bareng, program ekosistem (Growth Talk, Grow Connect,
              KAMAR, PAGAR), dan cara bergabung menjadi volunteer bersama 100+ alumni tim kami.
            </p>
          </div>
          <Link
            href="/volunteer"
            className="w-full md:w-auto shrink-0 bg-[#5A9A77] hover:bg-[#498263] text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl text-center transition"
          >
            Buka Halaman Volunteer
          </Link>
        </div>
      </section>
    </div>
  );
}
