import { useState } from "react";
import { Award, Calendar, MapPin, Globe2, CheckCircle, ExternalLink, X, ArrowUpRight, Sparkles } from "lucide-react";
import { certifications, languages, additionalInfo } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Certification() {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);

  return (
    <section id="certification" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true }}
            className="inline-block mb-3"
          >
            <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-widest px-3.5 py-1 border-[2.5px] border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]">
              CERTIFIED SKILLS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-['Archivo_Black',sans-serif] font-black text-4xl sm:text-5xl md:text-6xl text-black dark:text-white uppercase tracking-tight"
          >
            SERTIFIKASI & PELATIHAN
          </motion.h2>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -5, boxShadow: "9px 9px 0px #0047ff" }}
              className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b-2 border-black dark:border-white">
                  <span className="bg-[#0047ff] text-white font-mono text-[11px] font-black px-2.5 py-0.5 border border-black uppercase tracking-wider shadow-[2px_2px_0px_#000]">
                    {cert.title.startsWith("Short Class") ? "Short Class" : cert.title}
                  </span>
                  <span className="font-mono text-xs font-black text-zinc-600 dark:text-zinc-400 uppercase">
                    {cert.date}
                  </span>
                </div>

                <h4 className="font-['Archivo_Black',sans-serif] font-black text-lg sm:text-xl text-black dark:text-white uppercase mb-2">
                  {cert.issuer.includes("Erlangga")
                    ? "Edutainment Seminar: AI Opportunities"
                    : cert.title.startsWith("Short Class")
                    ? cert.title
                    : `${cert.title} — ${cert.issuer}`}
                </h4>

                <p className="font-mono text-xs font-bold text-[#0047ff] uppercase tracking-wider mb-4">
                  Issuer: {cert.issuer}
                </p>

                {cert.description && (
                  <p className="font-mono text-xs text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed mb-6">
                    {cert.description}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t-2 border-black dark:border-white flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-black uppercase text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 self-start sm:self-auto">
                  <Globe2 className="w-3.5 h-3.5" />
                  {cert.location || "Online / Web"}
                </span>

                {cert.link && (
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-black text-white dark:bg-white dark:text-black border-2 border-black font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-wider hover:bg-[#0047ff] hover:text-white dark:hover:bg-[#0047ff] dark:hover:text-white transition-colors"
                  >
                    <span>LIHAT SERTIFIKAT</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages & Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-zinc-50 dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff]"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-black dark:border-white">
              <div className="w-10 h-10 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg text-black dark:text-white uppercase">
                Languages
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {languages.map((lang, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.03, x: 2 }}
                  className="flex items-center justify-between p-3.5 bg-white dark:bg-zinc-800 border-2 border-black dark:border-white font-mono text-xs font-bold text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff]"
                >
                  <span className="uppercase">{lang.name}</span>
                  <span className="bg-[#0047ff] text-white px-2 py-0.5 text-[10px] uppercase font-black shadow-[1px_1px_0px_#000]">
                    {lang.level}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-zinc-50 dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff]"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-black dark:border-white">
              <div className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black border-2 border-black flex items-center justify-center">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg text-black dark:text-white uppercase">
                Profile Highlights
              </h3>
            </div>

            <div className="space-y-2.5">
              {additionalInfo.map((info, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 3 }}
                  className="flex items-start gap-2.5 font-mono text-xs font-bold text-zinc-800 dark:text-zinc-200"
                >
                  <span className="text-[#0047ff] font-black text-sm">✓</span>
                  <span>{info}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
