import { useState } from "react";
import { Sparkles, ChevronDown, CheckCircle2, Award, BookOpen, Warehouse, Cpu, ArrowUpRight, X, User, MapPin, Mail, Phone, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { profileData } from "../data";

export default function About() {
  const [showFullDetails, setShowFullDetails] = useState(true);
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);

  const experiences = [
    "Operasional ritel & customer service prima",
    "Daily Stock Opname (Daily SO) & General SO",
    "Penginputan data inventaris & administrasi digital",
    "Sistem Informasi & Analisis Proses Bisnis",
    "Front-End Web Development (React & Tailwind CSS)",
    "Microsoft Office & Google Workspace Productivity"
  ];

  const highlights = [
    {
      icon: <Cpu className="w-5 h-5 text-black dark:text-white" />,
      title: "Design & Logic Fusion",
      desc: "Memadukan visual Neo-Brutalist yang kuat dengan arsitektur sistem informasi modern.",
      accent: "hover:border-[#0047ff]"
    },
    {
      icon: <BookOpen className="w-5 h-5 text-black dark:text-white" />,
      title: "Semester 7 UNINDRA",
      desc: "Mahasiswa aktif Sistem Informasi Universitas Indraprasta PGRI (UNINDRA).",
      accent: "hover:border-[#0047ff]"
    },
    {
      icon: <Warehouse className="w-5 h-5 text-black dark:text-white" />,
      title: "Inventory & Stock Audit",
      desc: "Pengalaman nyata Daily Stock Opname dan akurasi selisih stok gudang/toko.",
      accent: "hover:border-[#0047ff]"
    },
    {
      icon: <Award className="w-5 h-5 text-black dark:text-white" />,
      title: "SOP & Digital Ethics",
      desc: "Kedisiplinan SOP tinggi, ketelitian input data, dan komitmen pelayanan prima.",
      accent: "hover:border-[#0047ff]"
    }
  ];

  const toggleDetails = () => {
    setShowFullDetails((prev) => !prev);
  };

  return (
    <section id="about" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Giant WHO AM I? Hero Card */}
        <div className="relative">
          {/* Angled Animated Sticker Label - CLICKABLE ACTION */}
          <motion.button
            onClick={toggleDetails}
            initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: -2.5, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, type: "spring" }}
            whileHover={{ scale: 1.1, rotate: 0 }}
            whileTap={{ scale: 0.95 }}
            title="Klik untuk membuka / menutup detail profil"
            className="absolute -top-5 left-4 sm:left-8 z-20 cursor-pointer inline-flex items-center gap-2 bg-white dark:bg-zinc-900 text-black dark:text-white font-['Archivo_Black',sans-serif] font-black text-xs sm:text-sm uppercase tracking-widest px-4 py-1.5 border-[2.5px] border-black dark:border-white shadow-[4px_4px_0px_#0047ff] hover:bg-[#0047ff] hover:text-white transition-colors"
          >
            <span>WHO AM I? ⚡</span>
            <span className="font-mono text-[10px] bg-black text-white dark:bg-white dark:text-black px-1.5 py-0.5 border border-black">
              {showFullDetails ? "TUTUP" : "BUKA"}
            </span>
          </motion.button>

          {/* Electric Blue Statement Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#0047ff] text-white p-8 sm:p-12 md:p-16 border-[3.5px] border-black dark:border-white shadow-[8px_8px_0px_#000] dark:shadow-[8px_8px_0px_#fff] relative overflow-hidden group"
          >
            {/* Background Animated Gradient Orb */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-20 -bottom-20 w-96 h-96 bg-white rounded-full blur-3xl pointer-events-none"
            />

            <h2 className="font-['Archivo_Black',sans-serif] font-black text-2xl sm:text-3xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.1] mb-6 relative z-10">
              I REJECT THE BORING. I CRAFT DIGITAL EXPERIENCES THAT PUNCH YOU IN THE FACE WITH COLOR, MOTION, AND RAW TYPOGRAPHY. BORN ON THE INTERNET, DESIGNING FOR THE FUTURE.
            </h2>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t-2 border-white/30 relative z-10">
              <p className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase opacity-90 flex items-center gap-2">
                <span>ADITYA FIRMANSAH</span>
                <span className="w-1.5 h-1.5 bg-white rounded-full" />
                <span>SISTEM INFORMASI UNINDRA</span>
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {/* Button 1: Toggle Accordion */}
                <motion.button
                  whileHover={{ scale: 1.05, x: 2, y: 2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleDetails}
                  className="inline-flex items-center gap-2 bg-white text-black font-mono font-bold text-xs uppercase tracking-widest px-4 py-2.5 border-2 border-black shadow-[3px_3px_0px_#000] cursor-pointer"
                >
                  <span>{showFullDetails ? "SEMBUNYIKAN DETAIL" : "LIHAT KREDENSIAL"}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showFullDetails ? "rotate-180" : ""}`} />
                </motion.button>

                {/* Button 2: Open Interactive Bio Card Modal */}
                <motion.button
                  whileHover={{ scale: 1.05, x: 2, y: 2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsBioModalOpen(true)}
                  className="inline-flex items-center gap-2 bg-black text-white font-mono font-bold text-xs uppercase tracking-widest px-4 py-2.5 border-2 border-white shadow-[3px_3px_0px_#fff] cursor-pointer hover:bg-zinc-800 transition-colors"
                >
                  <span>KARTU PROFIL POPUP</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Expandable Detailed Background Bento Box with Motion */}
        <AnimatePresence>
          {showFullDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="mt-8 pt-4 overflow-hidden"
            >
              <div className="grid lg:grid-cols-12 gap-8">
                {/* Academic & Professional Narrative */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="lg:col-span-7 bg-zinc-50 dark:bg-zinc-900 p-6 sm:p-8 border-[2.5px] border-black dark:border-white shadow-[5px_5px_0px_#000] dark:shadow-[5px_5px_0px_#fff]"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="font-['Archivo_Black',sans-serif] text-xl font-black uppercase text-black dark:text-white flex items-center gap-2">
                      <span>Profil & Latar Belakang</span>
                      <Sparkles className="w-4 h-4 text-[#0047ff]" />
                    </h3>
                    <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 bg-[#0047ff] text-white border border-black">
                      SEMESTER 7
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6 font-medium">
                    {profileData.bio}
                  </p>
                  
                  <h4 className="font-mono text-xs font-black uppercase tracking-wider text-black dark:text-white mb-3 pt-4 border-t border-black/10 dark:border-white/10">
                    Keahlian & Pengalaman Operasional:
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {experiences.map((exp, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        className="flex items-start gap-2 text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200"
                      >
                        <span className="text-[#0047ff] font-black">▸</span>
                        <span>{exp}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Highlights Quad Bento */}
                <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
                  {highlights.map((h, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 + idx * 0.08 }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-5 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] transition-all"
                    >
                      <div className="w-9 h-9 bg-zinc-100 dark:bg-zinc-800 border-2 border-black dark:border-white flex items-center justify-center mb-3">
                        {h.icon}
                      </div>
                      <h4 className="font-['Archivo_Black',sans-serif] text-xs uppercase font-black text-black dark:text-white mb-1">
                        {h.title}
                      </h4>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-normal font-medium">
                        {h.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Bio Card Modal */}
        <AnimatePresence>
          {isBioModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
              onClick={() => setIsBioModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-zinc-900 border-[3.5px] border-black dark:border-white p-6 sm:p-8 max-w-2xl w-full shadow-[12px_12px_0px_#0047ff] relative max-h-[90vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  onClick={() => setIsBioModalOpen(false)}
                  className="absolute top-4 right-4 p-2 bg-black text-white dark:bg-white dark:text-black border-2 border-black cursor-pointer hover:bg-[#0047ff] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5 stroke-[3]" />
                </button>

                <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-black dark:border-white">
                  <img
                    src={profileData.avatar}
                    alt={profileData.name}
                    className="w-16 h-16 rounded-full border-2 border-black object-cover"
                  />
                  <div>
                    <h3 className="font-['Archivo_Black',sans-serif] text-2xl font-black uppercase text-black dark:text-white">
                      {profileData.name}
                    </h3>
                    <p className="font-mono text-xs font-bold text-[#0047ff] uppercase">
                      {profileData.brandTitle || profileData.titles[0]}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                  <div className="p-4 bg-zinc-100 dark:bg-zinc-800 border-2 border-black dark:border-white">
                    <p className="font-bold leading-relaxed">{profileData.bio}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-950 border border-black dark:border-white">
                      <span className="font-black text-zinc-500 uppercase block text-[10px]">Lokasi</span>
                      <span className="font-bold">{profileData.location}</span>
                    </div>
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-950 border border-black dark:border-white">
                      <span className="font-black text-zinc-500 uppercase block text-[10px]">Pendidikan</span>
                      <span className="font-bold">UNINDRA • Sistem Informasi</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end gap-3">
                    <button
                      onClick={() => setIsBioModalOpen(false)}
                      className="px-6 py-2.5 bg-[#0047ff] text-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase border-2 border-black cursor-pointer shadow-[3px_3px_0px_#000]"
                    >
                      TUTUP
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
