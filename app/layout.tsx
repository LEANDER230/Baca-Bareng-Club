import React from "react";
import Navbar, { GrowBarengLogo } from "./components/Navbar";
import Footer from "./components/Footer";
export const metadata = {
  title: "Baca Bareng Club | Komunitas Literasi & Self-Growth",
  description:
    "Ruang baca bareng yang hangat, ramah, dan suportif bagi anak muda Indonesia. 30 Day Morning Reading Challenge & Digital Detox.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <style>{`
          body { font-family: 'Plus Jakarta Sans', sans-serif; }
        `}</style>
      </head>
      <body className="bg-white text-slate-900 antialiased selection:bg-[#8EE0FF]/50 selection:text-[#0B3553]">
        <Navbar />
        <main>{children}</main>
<Footer />
      
