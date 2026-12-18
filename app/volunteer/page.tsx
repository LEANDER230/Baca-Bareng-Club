"use client";

import React, { useState } from "react";
import Link from "next/link";

type RecommendationKey = "challenge" | "detox" | "hours" | "festival";

const RECOMMENDATIONS: Record<
  RecommendationKey,
  {
    brand: string;
    title: string;
    desc: string;
    note?: string;
    href: string;
    cta: string;
    external?: boolean;
    cardClass: string;
    btnClass: string;
  }
> = {
  challenge: {
    brand: "Baca Bareng Club",
    title: "30 Day Morning Reading Challenge",
    desc: "Pas buat kamu yang ingin konsisten membangun kebiasaan membaca dan refleksi tiap jam 05.00 WIB dari rumah.",
    href: "/30-day-challenge",
    cta: "Lihat 30 Day Challenge",
    cardClass: "bg-[#F4FAFC] border-[#BFDAE4] text-[#0B2D48]",
    btnClass: "bg-[#0B2D48] hover:bg-[#163F62] text-white",
  },
  detox: {
    brand: "Baca Bareng Club",
    title: "Digital Detox: Silent Reading",
    desc: "Pas buat kamu yang butuh rehat dari layar HP, membaca buku fisik di Taman Suropati, dan ngobrol santai bareng teman baru.",
    href: "/digital-detox",
    cta: "Lihat Digital Detox",
    cardClass: "bg-[#F4FAFC] border-[#BFDAE4] text-[#0B2D48]",
    btnClass: "bg-[#0B2D48] hover:bg-[#163F62] text-white",
  },
  hours: {
    brand: "Hours & Miles",
    title: "Hours & Miles (Running & Back to Nature)",
    desc: "10% Sport, 10% Networking, 80% Have Fun. Cocok buat kamu yang ingin gerak santai, eksplor alam, dan kenalan tanpa canggung.",
    href: "/hours-and-miles",
    cta: "Buka Hours & Miles",
    cardClass: "bg-[#FFF9F0] border-[#FBB040]/60 text-[#353838]",
    btnClass: "bg-[#E85731] hover:bg-[#C94422] text-white",
  },
  festival: {
    brand: "Berani Mulai Festival",
    title: "Berani Mulai Festival 2027",
    desc: "Perayaan tahunan untuk menjembatani jarak antara niat dan aksi lewat booth interaktif dan Tembok Keberanian.",
    note: "Puncak acaranya dijadwalkan Oktober 2027—pantau terus Instagram @beranimulaifest biar tidak ketinggalan info rangkaian Goes to Festival!",
    href: "https://instagram.com/beranimulaifest",
    cta: "Pantau Instagram @beranimulaifest",
    external: true,
    cardClass: "bg-[#292C52] border-[#292C52] text-white",
    btnClass: "bg-[#FFDE59] hover:bg-[#F5D242] text-[#292C52]",
  },
};

export default function HomePage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [goal, setGoal] = useState<"reading" | "active" | "experience" | null>(null);
  const [result, setResult] = useState<RecommendationKey | null>(null);

  function handleGoalSelect(choice: "reading" | "active" | "experience") {
    setGoal(choice);
    if (choice === "active") {
      setResult("hours");
      setStep(3);
    } else if (choice === "experience") {
      setResult("festival");
      setStep(3);
    } else {
      setStep(2);
    }
  }

  function handleReadingFormat(format: "online" | "offline") {
    setResult(format === "online" ? "challenge" : "detox");
    setStep(3);
  }

  function resetQuiz() {
    setStep(1);
    setGoal(null);
    setResult(null);
  }

  const activeRec = result ? RECOMMENDATIONS[result] : null;

  return (
    <div className="bg-white text-[#262323] pb-20 overflow-x-hidden">
      {/* 1. HERO CLEAN */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-24 sm:pb-24 text-center">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#18B98B] mb-5">
          Grow Bareng
        </p>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#262323] max-w-3xl mx-auto mb-6">
          Berani mulai, tumbuh bareng.
        </h1>

        <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-9">
          Ekosistem komunitas pengembangan diri anak muda—dari literasi, olahraga santai, hingga
          festival keberanian.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#ekosistem"
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#18B98B] hover:bg-[#129972] text-white font-bold text-sm transition"
          >
            Jelajahi Komunitas
          </a>
          <a
            href="#pilih-mana"
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl border border-slate-200 hover:border-[#262323] text-[#262323] font-bold text-sm transition"
          >
            Bingung Pilih yang Mana?
          </a>
        </div>

        <div className="grid grid-cols-3 gap-6 max-w-md mx-auto mt-14 pt-8 border-t border-slate-100">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#262323]">15K+</p>
            <p className="text-xs text-slate-500 mt-1">Followers</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#18B98B]">4,8/5</p>
            <p className="text-xs text-slate-500 mt-1">Kepuasan</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#262323]">100+</p>
            <p className="text-xs text-slate-500 mt-1">Alumni Tim</p>
          </div>
        </div>
      </section>

      {/* 2. TIGA KOMUNITAS / IP UTAMA */}
      <section id="ekosistem" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#262323] tracking-tight">
            Tiga Ruang Tumbuh Kami
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Klik salah satu untuk masuk ke halaman dan identitas brand-nya masing-masing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/baca-bareng"
            className="group rounded-3xl border border-slate-200 hover:border-[#28A9EB] bg-white p-7 flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#28A9EB] mb-5" />
              <h3 className="text-xl font-extrabold text-[#262323] mb-2">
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

          <Link
            href="/hours-and-miles"
            className="group rounded-3xl border border-slate-200 hover:border-[#E85731] bg-white p-7 flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FBB040] mb-5" />
              <h3 className="text-xl font-extrabold text-[#262323] mb-2">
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

          <Link
            href="/berani-mulai-festival"
            className="group rounded-3xl border border-slate-200 hover:border-[#292C52] bg-white p-7 flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#292C52] mb-5" />
              <h3 className="text-xl font-extrabold text-[#262323] mb-2">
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

      {/* 3. KUIS INTERAKTIF: BINGUNG PILIH YANG MANA? */}
      <section id="pilih-mana" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="bg-[#F4FAF8] border border-[#18B98B]/25 rounded-3xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#18B98B] mb-1.5">
                Rekomendasi Cepat
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#262323]">
                Bingung cocok masuk yang mana?
              </h2>
            </div>

            {step > 1 && (
              <button
                type="button"
                onClick={resetQuiz}
                className="text-xs font-bold text-slate-500 hover:text-[#262323] underline transition"
              >
                Ulangi pertanyaan
              </button>
            )}
          </div>

          {step === 1 && (
            <div>
              <p className="text-sm text-slate-600 mb-4 font-semibold">
                1. Apa yang paling kamu butuhkan saat ini?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleGoalSelect("reading")}
                  className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#18B98B] transition"
                >
                  <p className="font-bold text-sm text-[#262323] mb-1">
                    Baca buku &amp; refleksi diri
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Ingin lebih tenang, fokus, atau lepas sejenak dari HP.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleGoalSelect("active")}
                  className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#18B98B] transition"
                >
                  <p className="font-bold text-sm text-[#262323] mb-1">
                    Olahraga santai &amp; teman baru
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Ingin gerak bareng, main ke alam, dan networking ringan.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleGoalSelect("experience")}
                  className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#18B98B] transition"
                >
                  <p className="font-bold text-sm text-[#262323] mb-1">
                    Ikut festival &amp; pengalaman baru
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Tertarik dengan event besar, booth seru, dan tantangan berani mulai.
                  </p>
                </button>
              </div>
            </div>
          )}

          {step === 2 && goal === "reading" && (
            <div>
              <p className="text-sm text-slate-600 mb-4 font-semibold">
                2. Lebih nyaman ketemu online dari rumah atau langsung offline?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleReadingFormat("online")}
                  className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#28A9EB] transition"
                >
                  <p className="font-bold text-sm text-[#262323] mb-1">
                    Online dari rumah (rutin pagi)
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Baca dan journaling bareng jam 05.00 WIB selama 30 hari.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleReadingFormat("offline")}
                  className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#28A9EB] transition"
                >
                  <p className="font-bold text-sm text-[#262323] mb-1">
                    Offline ketemu langsung di taman
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Baca buku fisik tanpa distraksi HP di Taman Suropati.
                  </p>
                </button>
              </div>
            </div>
          )}

          {step === 3 && activeRec && (
            <div
              className={`rounded-2xl border p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${activeRec.cardClass}`}
            >
              <div className="max-w-xl">
                <p className="text-xs font-bold opacity-75 mb-1">
                  Cocok buat kamu • {activeRec.brand}
                </p>
                <h3 className="text-xl font-extrabold mb-1.5">
                  {activeRec.title}
                </h3>
                <p className="text-sm opacity-90 leading-relaxed">
                  {activeRec.desc}
                </p>
                {activeRec.note && (
                  <p className="text-xs opacity-80 mt-2.5 leading-relaxed">
                    {activeRec.note}
                  </p>
                )}
              </div>

              {activeRec.external ? (
                <a
                  href={activeRec.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`shrink-0 px-5 py-3 rounded-xl text-sm font-bold text-center transition ${activeRec.btnClass}`}
                >
                  {activeRec.cta}
                </a>
              ) : (
                <Link
                  href={activeRec.href}
                  className={`shrink-0 px-5 py-3 rounded-xl text-sm font-bold text-center transition ${activeRec.btnClass}`}
                >
                  {activeRec.cta}
                </Link>
              )}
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
            <h2 className="text-lg font-extrabold text-[#262323]">
              Ingin ikut berkontribusi di balik layar?
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Kenali ekosistem internal dan cara bergabung sebagai volunteer Grow Bareng.
            </p>
          </div>
          <Link
            href="/volunteer"
            className="shrink-0 px-5 py-3 rounded-2xl border border-[#262323] hover:bg-[#262323] hover:text-white text-[#262323] text-sm font-bold transition"
          >
            Lihat Halaman Volunteer
          </Link>
        </div>
      </section>
    </div>
  );
}
