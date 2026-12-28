import { Users2, ShieldCheck, Calendar, Award } from "lucide-react";
import { orgExperiences } from "../data";
import { motion } from "motion/react";

export default function Organization() {
  return (
    <section id="organization" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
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
              LEADERSHIP & ROLES
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-['Archivo_Black',sans-serif] font-black text-4xl sm:text-5xl md:text-6xl text-black dark:text-white uppercase tracking-tight"
          >
            PENGALAMAN ORGANISASI
          </motion.h2>
        </div>

        {/* Card for Organization with Animation */}
        {orgExperiences.map((org, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -4, boxShadow: "9px 9px 0px #0047ff" }}
            className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-10 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] transition-all"
          >
            {/* Header Content */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b-2 border-black dark:border-white">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center">
                  <Users2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-['Archivo_Black',sans-serif] font-black text-xl text-black dark:text-white uppercase">
                    {org.role}
                  </h3>
                  <p className="font-mono text-xs font-bold text-[#0047ff] uppercase tracking-wider mt-0.5">
                    {org.organization}
                  </p>
                </div>
              </div>

              <span className="bg-black text-white dark:bg-white dark:text-black font-mono text-xs font-black px-3 py-1 border border-black uppercase tracking-wider self-start sm:self-auto shadow-[2px_2px_0px_#0047ff]">
                LEADER & COORDINATOR
              </span>
            </div>

            {/* Descriptions */}
            <ul className="space-y-2.5 mb-6">
              {org.description.map((bullet, bIdx) => (
                <motion.li
                  key={bIdx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 + bIdx * 0.04 }}
                  className="flex items-start gap-2.5 font-mono text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed"
                >
                  <span className="text-[#0047ff] font-black shrink-0">▸</span>
                  <span>{bullet}</span>
                </motion.li>
              ))}
            </ul>

            {/* Core Competencies / Skill Tags */}
            <div className="pt-4 border-t-2 border-black dark:border-white">
              <div className="flex flex-wrap gap-2">
                {org.skills.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    whileHover={{ scale: 1.05 }}
                    className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white font-mono text-[10px] sm:text-xs font-bold text-black dark:text-white uppercase"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
