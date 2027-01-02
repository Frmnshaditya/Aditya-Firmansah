import { useState } from "react";
import { Code2, Database, Lightbulb, ArrowUpRight, X } from "lucide-react";
import { profileData } from "../data";

export default function About() {
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);

  const pillars = [
    {
      icon: Code2,
      title: "Development",
      desc: "Membangun aplikasi web yang fungsional, responsif, dan terstruktur."
    },
    {
      icon: Database,
      title: "Database",
      desc: "Mengelola data sistem serta merancang struktur basis data yang rapi."
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      desc: "Mencari solusi digital yang efektif sesuai kebutuhan pengguna."
    }
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-zinc-50 dark:bg-zinc-950 transition-colors border-b-2 border-black dark:border-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] mb-3">
            02 • ABOUT ME
          </span>
          <h2 className="font-['Archivo_Black',sans-serif] font-black text-3xl sm:text-4xl md:text-5xl text-black dark:text-white uppercase tracking-tight">
            WHO AM I?
          </h2>
        </div>

        {/* Main About Statement Card */}
        <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 sm:p-10 shadow-[5px_5px_0px_#000] dark:shadow-[5px_5px_0px_#fff] mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-8">
              <p className="font-['Archivo_Black',sans-serif] text-xl sm:text-2xl md:text-3xl text-black dark:text-white uppercase leading-snug mb-4">
                Frontend-focused <span className="text-[#0047ff]">Web Developer</span> dengan pemahaman dasar Backend &amp; latar belakang Sistem Informasi.
              </p>
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                {profileData.bio}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-3 font-mono text-xs">
              <div className="p-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white">
                <span className="block text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400">
                  Pendidikan
                </span>
                <span className="font-bold text-black dark:text-white">
                  S1 Sistem Informasi • UNINDRA (Semester 7)
                </span>
              </div>
              <div className="p-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white">
                <span className="block text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400">
                  Domisili
                </span>
                <span className="font-bold text-black dark:text-white">
                  {profileData.location}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsBioModalOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 bg-black text-white dark:bg-white dark:text-black py-2.5 border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] text-xs font-black uppercase tracking-wider hover:bg-[#0047ff] hover:text-white dark:hover:bg-[#0047ff] dark:hover:text-white transition-colors cursor-pointer"
              >
                <span>RINGKASAN PROFIL</span>
                <ArrowUpRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Core Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0047ff] transition-[transform,box-shadow] duration-150"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-black text-zinc-400">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-['Archivo_Black',sans-serif] text-lg uppercase font-black text-black dark:text-white mb-1.5">
                  {pillar.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Lightweight Bio Popup Modal */}
        {isBioModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
            onClick={() => setIsBioModalOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 max-w-xl w-full shadow-[8px_8px_0px_#0047ff] relative max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setIsBioModalOpen(false)}
                aria-label="Tutup ringkasan profil"
                className="absolute top-4 right-4 p-2 bg-black text-white dark:bg-white dark:text-black border-2 border-black cursor-pointer hover:bg-[#0047ff] hover:text-white transition-colors"
              >
                <X className="w-4 h-4 stroke-[3]" />
              </button>

              <div className="flex items-center gap-4 mb-5 pb-4 border-b-2 border-black dark:border-white pr-10">
                <img
                  src={profileData.avatar}
                  alt={profileData.name}
                  className="w-14 h-14 rounded-full border-2 border-black object-cover object-top shrink-0"
                />
                <div>
                  <h3 className="font-['Archivo_Black',sans-serif] text-xl font-black uppercase text-black dark:text-white">
                    {profileData.name}
                  </h3>
                  <p className="font-mono text-xs font-bold text-[#0047ff] uppercase">
                    {profileData.roleHeadline}
                  </p>
                </div>
              </div>

              <div className="space-y-4 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                <p className="p-4 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white font-bold leading-relaxed">
                  {profileData.bio}
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-zinc-50 dark:bg-zinc-950 border border-black dark:border-white">
                    <span className="font-black text-zinc-500 uppercase block text-[10px]">
                      Email
                    </span>
                    <span className="font-bold break-all">{profileData.email}</span>
                  </div>
                  <div className="p-3 bg-zinc-50 dark:bg-zinc-950 border border-black dark:border-white">
                    <span className="font-black text-zinc-500 uppercase block text-[10px]">
                      Lokasi
                    </span>
                    <span className="font-bold">{profileData.location}</span>
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setIsBioModalOpen(false)}
                    className="px-5 py-2.5 bg-[#0047ff] text-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase border-2 border-black cursor-pointer shadow-[2px_2px_0px_#000] hover:bg-black transition-colors"
                  >
                    TUTUP
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
