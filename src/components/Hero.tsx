import { useState, useEffect } from "react";
import { ArrowUpRight, Download, Sparkles, Code2, Database, Box, CheckCircle } from "lucide-react";
import { profileData } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface HeroProps {
  onDownloadResume?: () => void;
}

export default function Hero({ onDownloadResume }: HeroProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  const roles = [
    "S1 Sistem Informasi (Semester 7)",
    "Aspiring Front-End Developer",
    "Stock Opname & Inventory Expert",
    "Web Developer & UI/UX Designer"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [roles.length]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const tickerItems = [
    "ADITYA FIRMANSAH",
    "SISTEM INFORMASI",
    "FRONT-END DEVELOPER",
    "REACT & TAILWIND CSS",
    "STOCK OPNAME & INVENTORY",
    "UI/UX & WEB DESIGN",
    "UNINDRA SEMESTER 7",
    "AVAILABLE FOR WORK",
    "ADITYA FIRMANSAH",
    "SISTEM INFORMASI",
    "FRONT-END DEVELOPER",
    "REACT & TAILWIND CSS",
    "STOCK OPNAME & INVENTORY"
  ];

  return (
    <section id="home" className="relative pt-24 sm:pt-32 pb-0 bg-white dark:bg-black transition-colors overflow-hidden">
      
      {/* Subtle Background Animated Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.06] bg-[radial-gradient(#0047ff_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-14 sm:pb-20 relative z-10">
        <div className="flex flex-col max-w-5xl">
          
          {/* Top Status Pill with Animated Pulse */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-zinc-100 dark:bg-zinc-900 border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[11px] font-black tracking-wider uppercase text-black dark:text-white">
                TERSEDIA UNTUK MAGANG & KERJA
              </span>
            </div>

            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block text-base"
            >
              ⚡
            </motion.span>
          </motion.div>

          {/* Main Headline & Animated Circular Photo Avatar */}
          <div className="relative flex flex-wrap items-center justify-between gap-6 mb-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.h1
                className="font-['Archivo_Black',sans-serif] font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-black dark:text-white uppercase tracking-[-0.04em] leading-[0.9]"
              >
                ADITYA<br />
                <span className="relative inline-block">
                  FIRMANSAH
                  {/* Decorative Underline Flash */}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="absolute -bottom-2 left-0 w-full h-2 sm:h-3 bg-[#0047ff] -z-10 origin-left"
                  />
                </span>
              </motion.h1>
            </motion.div>

            {/* Circular Interactive Avatar Badge with Spinning Ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, type: "spring", bounce: 0.4 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full shrink-0 group select-none"
            >
              {/* Spinning Outer Ring Stamp */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-3 rounded-full border-2 border-dashed border-[#0047ff] pointer-events-none"
              />

              {/* Avatar Frame */}
              <div className="w-full h-full rounded-full border-[3.5px] border-black dark:border-white overflow-hidden shadow-[7px_7px_0px_#0047ff] bg-zinc-900 relative">
                <img
                  src={profileData.avatar}
                  alt="Aditya Firmansah"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-115"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 rounded-full border border-white/20 pointer-events-none" />
              </div>

              {/* Floating Mini Sticker on Avatar */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 -right-2 bg-white dark:bg-black border-2 border-black dark:border-white px-2 py-0.5 shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff]"
              >
                <span className="font-mono font-black text-[9px] text-[#0047ff] uppercase">UNINDRA S7</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Dynamic Animated Role Flipper */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <div className="h-12 sm:h-14 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRoleIndex}
                  initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -24, opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="font-['Archivo_Black',sans-serif] font-black text-xl sm:text-2xl md:text-3xl text-[#0047ff] tracking-tight uppercase flex items-center gap-2"
                >
                  <span className="text-black dark:text-white">▸</span>
                  <span>{roles[currentRoleIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="font-mono text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide max-w-2xl">
              Universitas Indraprasta PGRI (UNINDRA) • Front-End Development & Daily Stock Opname
            </p>
          </motion.div>

          {/* Quick Stats Bento Row with Micro-Animations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8"
          >
            {[
              { label: "AKADEMIK", val: "SEMESTER 7", sub: "UNINDRA Jakarta", icon: Code2 },
              { label: "APLIKASI PROD", val: "4 PROYEK", sub: "LPMQ, DompetKu, Stoku, Vowsss", icon: Box },
              { label: "SERTIFIKASI", val: "5 SERTIFIKAT", sub: "Telkomsel & MySkill", icon: Sparkles },
              { label: "OPERASIONAL", val: "STOCK OPNAME", sub: "Daily & General SO", icon: Database }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="p-3.5 bg-zinc-50 dark:bg-zinc-900 border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[9px] font-bold text-zinc-500 dark:text-zinc-400 uppercase">{stat.label}</span>
                    <Icon className="w-3.5 h-3.5 text-[#0047ff]" />
                  </div>
                  <p className="font-['Archivo_Black',sans-serif] font-black text-sm sm:text-base text-black dark:text-white uppercase leading-tight">
                    {stat.val}
                  </p>
                  <p className="font-mono text-[10px] text-zinc-600 dark:text-zinc-400 font-bold truncate mt-0.5">
                    {stat.sub}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Action Buttons with Spring Animations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            {/* HUBUNGI SAYA Button */}
            <motion.button
              whileHover={{ scale: 1.03, x: 2, y: 2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection("contact")}
              className="bg-[#0047ff] text-white px-8 sm:px-10 py-4 font-['Archivo_Black',sans-serif] font-black text-sm sm:text-base tracking-wider uppercase border-[3px] border-black dark:border-white shadow-[5px_5px_0px_#000] dark:shadow-[5px_5px_0px_#fff] cursor-pointer inline-flex items-center gap-3 transition-colors"
            >
              <span>HUBUNGI SAYA</span>
              <ArrowUpRight className="w-5 h-5 stroke-[3]" />
            </motion.button>

            {/* LIHAT PROYEK Button */}
            <motion.button
              whileHover={{ scale: 1.03, x: 2, y: 2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection("projects")}
              className="bg-white dark:bg-zinc-900 text-black dark:text-white px-7 py-4 font-mono font-bold text-xs sm:text-sm tracking-widest uppercase border-[2.5px] border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] cursor-pointer transition-colors"
            >
              LIHAT PROYEK
            </motion.button>

            {/* DOWNLOAD CV Button */}
            {onDownloadResume && (
              <motion.button
                whileHover={{ scale: 1.03, x: 2, y: 2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onDownloadResume}
                className="bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white px-6 py-4 font-mono font-bold text-xs sm:text-sm tracking-widest uppercase border-[2.5px] border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] cursor-pointer inline-flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD CV</span>
              </motion.button>
            )}
          </motion.div>
        </div>
      </div>

      {/* Infinite Marquee Ticker Banner (Blue Ribbon) */}
      <div className="w-full bg-[#0047ff] text-white py-3.5 sm:py-4 border-y-[3px] border-black dark:border-white overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {tickerItems.map((text, i) => (
            <div key={i} className="flex items-center gap-8 font-['Archivo_Black',sans-serif] font-black text-sm sm:text-base tracking-widest uppercase">
              <span>{text}</span>
              <span className="w-2.5 h-2.5 bg-white rounded-full inline-block"></span>
            </div>
          ))}
          {tickerItems.map((text, i) => (
            <div key={`repeat-${i}`} className="flex items-center gap-8 font-['Archivo_Black',sans-serif] font-black text-sm sm:text-base tracking-widest uppercase">
              <span>{text}</span>
              <span className="w-2.5 h-2.5 bg-white rounded-full inline-block"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
