import { GraduationCap, BookOpen, Sparkles, CheckCircle } from "lucide-react";
import { educationList } from "../data";
import { motion } from "motion/react";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true }}
            className="inline-block mb-3"
          >
            <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-widest px-3.5 py-1 border-[2.5px] border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]">
              ACADEMIC JOURNEY
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-['Archivo_Black',sans-serif] font-black text-4xl sm:text-5xl md:text-6xl text-black dark:text-white uppercase tracking-tight"
          >
            PENDIDIKAN
          </motion.h2>
        </div>

        {/* Education Grid with Stagger */}
        <div className="grid md:grid-cols-2 gap-8">
          {educationList.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              whileHover={{ y: -5, boxShadow: "9px 9px 0px #0047ff" }}
              className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b-2 border-black dark:border-white">
                  <div className="w-10 h-10 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="bg-black text-white dark:bg-white dark:text-black font-mono text-xs font-black px-3 py-1 border border-black uppercase tracking-wider shadow-[2px_2px_0px_#0047ff]">
                    {edu.period}
                  </span>
                </div>

                <h3 className="font-['Archivo_Black',sans-serif] font-black text-xl text-black dark:text-white uppercase mb-1.5">
                  {edu.school}
                </h3>
                <p className="font-mono text-xs font-bold text-[#0047ff] uppercase tracking-wider mb-4">
                  {edu.degree}
                </p>

                {edu.details && (
                  <p className="font-mono text-xs text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed mb-4">
                    {edu.details}
                  </p>
                )}

                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-black/10 dark:border-white/10">
                    <p className="font-mono text-[10px] font-black uppercase tracking-wider text-black dark:text-white mb-2">
                      Coursework Focus:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((item, cIdx) => (
                        <motion.span
                          key={cIdx}
                          whileHover={{ scale: 1.05 }}
                          className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white text-[10px] font-mono font-bold text-black dark:text-white"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t-2 border-black dark:border-white flex items-center justify-between font-mono text-[10px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-[#0047ff]" />
                  {edu.statusBadge || "Verified"}
                </span>
                <span className="text-[#0047ff]">UNINDRA // SI</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
