"use client";

import React, { useState } from "react";

const ADMIN_WA_NUMBER = "6285694057352";

const BACK_TO_NATURE_OPTIONS = [
  {
    tag: "Hot Spring & Wellness",
    title: "Sari Ater Hot Spring Resort (Ciater, Subang)",
    desc: "Area 30 ha di lereng Gunung Tangkuban Parahu. Bisa kombinasi jogging pagi sejuk, berendam air panas alami, berkuda, panahan, bersepeda, hingga area camping park/glamping.",
    link: "https://www.sariater-hotel.com/",
    linkLabel: "Lihat sariater-hotel.com",
  },
  {
    tag: "Tea Walk & Outbound",
    title: "Trekking Kebun Teh & Fun Games",
    desc: "Jalan santai di perkebunan teh Ciater/Puncak, cocok untuk pemula yang ingin olahraga ringan sambil menikmati udara pegunungan dan sesi ngobrol bareng.",
  },
  {
    tag: "Camp & Firelight",
    title: "Glamping, Campervan & Api Unggun",
    desc: "Alternatif santai tanpa ribet bawa alat camp sendiri—bisa diisi BBQ bareng, refleksi malam, dan sesi lepas HP seharian.",
  },
  {
    tag: "Water Adventure",
    title: "River Tubing & Susur Sungai",
    desc: "Aktivitas seru berbasis air buat yang ingin suasana lebih playful dari sekadar trekking menuju curug.",
  },
];

export default function HoursAndMilesPage() {
  const [eventChoice, setEventChoice] = useState("Running & Networking");
  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [instagram, setInstagram] = useState("");
  const [hasPaid, setHasPaid] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hasPaid) return;

    const message = [
      `Halo tim Hours & Miles, saya sudah mendaftar & melakukan pembayaran QRIS:`,
      ``,
      `• Event: ${eventChoice}`,
      `• Nama: ${fullName}`,
      `• No. WhatsApp: ${whatsapp}`,
      `• Instagram: ${instagram || "-"}`,
      `• Status: Sudah bayar via QRIS (bukti transfer saya kirimkan setelah chat ini)`,
    ].join("\n");

    const url = `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="bg-[#FFF9F0] text-[#353838] pb-20 overflow-x-hidden">
      {/* HERO */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-12 sm:pt-20 sm:pb-16">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E85731] mb-4">
          10% Sport • 10% Networking • 80% Have Fun
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-2xl mb-4">
          Paces doesn&apos;t matter, let&apos;s run and fun.
        </h1>
        <p className="text-slate-600 text-base leading-relaxed max-w-xl mb-8">
          Bukan tentang siapa yang paling cepat, tapi tentang berani bergerak, eksplor alam, dan
          pulang membawa circle baru.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="#daftar"
            className="px-6 py-3.5 rounded-2xl bg-[#E85731] hover:bg-[#C94422] text-white text-sm font-bold text-center transition"
          >
            Daftar &amp; Bayar Sekarang
          </a>
          <a
            href="#back-to-nature"
            className="px-6 py-3.5 rounded-2xl border border-[#FBB040]/70 bg-white hover:border-[#E85731] text-[#353838] text-sm font-bold text-center transition"
          >
            Explore Back to Nature
          </a>
        </div>
      </section>

      {/* DUA PROGRAM UTAMA */}
      <section
        id="program"
        className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6 pb-14"
      >
        <div className="bg-white border border-[#FBB040]/45 rounded-3xl p-7 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#E85731]">Mingguan</span>
            <h2 className="text-2xl font-extrabold mt-2 mb-2">
              Running &amp; Networking
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Lari santai bersama (seperti sesi malam di GBK Softball Field Area) yang dipadukan
              dengan kenalan dan ngobrol santai antar peserta.
            </p>
          </div>
          <a
            href="#daftar"
            onClick={() => setEventChoice("Running & Networking")}
            className="w-full py-3 rounded-2xl bg-[#E85731] hover:bg-[#C94422] text-white text-sm font-bold text-center transition"
          >
            Pilih Running &amp; Networking
          </a>
        </div>

        <div className="bg-white border border-[#FBB040]/45 rounded-3xl p-7 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#E85731]">Bulanan</span>
            <h2 className="text-2xl font-extrabold mt-2 mb-2">
              Back to Nature
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Trip alam yang nggak melulu curug—mulai dari pemandian air panas, tea walk kebun teh,
              glamping, hingga river tubing.
            </p>
          </div>
          <a
            href="#daftar"
            onClick={() => setEventChoice("Back to Nature")}
            className="w-full py-3 rounded-2xl bg-[#2E2A27] hover:bg-[#1E1B19] text-white text-sm font-bold text-center transition"
          >
            Pilih Back to Nature
          </a>
        </div>
      </section>

      {/* EXPLORE BACK TO NATURE */}
      <section id="back-to-nature" className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85731] mb-1.5">
            Explore Opportunities
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Ide Destinasi Back to Nature (Nggak Harus Curug)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BACK_TO_NATURE_OPTIONS.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#FBB040]/35 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[11px] font-bold text-[#C94422] bg-[#FBB040]/20 px-3 py-1 rounded-full mb-3">
                  {item.tag}
                </span>
                <h3 className="text-base font-extrabold mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-xs font-bold text-[#E85731] hover:underline"
                >
                  {item.linkLabel} →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FORM DAFTAR + WAJIB PAYMENT QRIS */}
      <section id="daftar" className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white border-2 border-[#FBB040]/50 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* KOLOM FORM */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E85731] mb-1">
              Registrasi &amp; Pembayaran
            </p>
            <h2 className="text-2xl font-extrabold mb-2">
              Daftar Event Hours &amp; Miles
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Untuk mengamankan slot, silakan isi data diri dan selesaikan pembayaran melalui QRIS
              resmi Grow Bareng di samping.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#353838] mb-1.5">
                  Pilih Event
                </label>
                <select
                  value={eventChoice}
                  onChange={(e) => setEventChoice(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#FFF9F0]/50 text-sm font-semibold focus:outline-none focus:border-[#E85731]"
                >
                  <option value="Running & Networking">Running &amp; Networking</option>
                  <option value="Back to Nature">Back to Nature</option>
                  <option value="Back to Nature - Sari Ater Hot Spring">
                    Back to Nature — Sari Ater Hot Spring
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#353838] mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama sesuai panggilan"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#E85731]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#353838] mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#E85731]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#353838] mb-1.5">
                    Username Instagram
                  </label>
                  <input
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@username"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#E85731]"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFF9F0] border border-[#FBB040]/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasPaid}
                  onChange={(e) => setHasPaid(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#E85731]"
                />
                <span className="text-xs text-[#353838] leading-relaxed">
                  <strong>Saya wajib sudah melakukan pembayaran</strong> melalui QRIS{" "}
                  <strong>GROW BARENG PAYMENTS, ORG</strong> dan siap melampirkan bukti transfer
                  di WhatsApp.
                </span>
              </label>

              <button
                type="submit"
                disabled={!hasPaid}
                className={`w-full py-3.5 rounded-2xl text-sm font-bold transition ${
                  hasPaid
                    ? "bg-[#E85731] hover:bg-[#C94422] text-white cursor-pointer"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                Kirim Pendaftaran &amp; Bukti Bayar ke WhatsApp
              </button>
            </form>
          </div>

          {/* KOLOM QRIS */}
          <div className="lg:col-span-5 bg-[#FFF9F0] border border-[#FBB040]/40 rounded-2xl p-5 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E85731] mb-1">
              Wajib Payment
            </p>
            <p className="text-sm font-extrabold text-[#353838] mb-3">
              QRIS Grow Bareng Payments
            </p>
            <div className="bg-white p-3 rounded-xl border border-slate-200 inline-block w-full max-w-[260px]">
              <img
                src="/qris.jpeg"
                alt="QRIS Grow Bareng Payments"
                className="w-full h-auto rounded-lg"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-3 leading-relaxed">
              Scan menggunakan GoPay, BCA, Mandiri, BNI, BRI, atau e-wallet lainnya. Pastikan nama
              merchant <strong>GROW BARENG PAYMENTS, ORG</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
