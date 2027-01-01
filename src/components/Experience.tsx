import { Briefcase, ArrowRight, Building2, Calendar, CheckCircle2, ArrowUpRight, MapPin } from "lucide-react";
import { workExperiences } from "../data";
import { motion } from "motion/react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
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
              PROFESSIONAL TRACK
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-['Archivo_Black',sans-serif] font-black text-4xl sm:text-5xl md:text-6xl text-black dark:text-white uppercase tracking-tight"
          >
            PENGALAMAN KERJA
          </motion.h2>
        </div>

        {/* Experience Stack with Animated Timeline Connector */}
        <div className="relative border-l-[3px] border-black dark:border-white ml-2 sm:ml-4 pl-6 sm:pl-10 space-y-10">
          {workExperiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline Pin Node with Pulse */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 500, delay: 0.1 + idx * 0.15 }}
                className="absolute -left-[35px] sm:-left-[51px] top-6 w-5 h-5 bg-[#0047ff] border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff]"
              />

              {/* Card container */}
              <motion.div
                whileHover={{ y: -4, boxShadow: "8px 8px 0px #0047ff" }}
                className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5 pb-4 border-b-2 border-black dark:border-white">
                  <div>
                    <h3 className="font-['Archivo_Black',sans-serif] font-black text-xl sm:text-2xl text-black dark:text-white uppercase">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm font-bold text-[#0047ff] uppercase tracking-wider mt-0.5 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 shrink-0" />
                      <span>{exp.company}</span>
                    </p>
                    {exp.organization && (
                      <p className="font-mono text-[11px] sm:text-xs font-bold text-zinc-600 dark:text-zinc-300 mt-1.5 leading-snug">
                        {exp.organization}
                      </p>
                    )}
                    {exp.location && (
                      <p className="font-mono text-[11px] font-bold text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{exp.location}</span>
                      </p>
                    )}
                  </div>

                  <span className="inline-block self-start shrink-0 bg-black text-white dark:bg-white dark:text-black font-mono text-xs font-black px-3 py-1 border border-black uppercase tracking-wider shadow-[2px_2px_0px_#0047ff]">
                    {exp.period}
                  </span>
                </div>

                {/* Grouped Jobdesk Sections (e.g. BQMI & LPMQ) */}
                {exp.groups && exp.groups.length > 0 ? (
                  <div className="space-y-4 mb-6">
                    <h4 className="font-['Archivo_Black',sans-serif] text-xs font-black uppercase tracking-wider text-black dark:text-white">
                      Jobdesk &amp; Tanggung Jawab:
                    </h4>
                    <div className="space-y-4">
                      {exp.groups.map((group, gIdx) => (
                        <div
                          key={gIdx}
                          className="p-4 bg-zinc-50 dark:bg-zinc-800/70 border-2 border-black dark:border-white"
                        >
                          <h5 className="font-['Archivo_Black',sans-serif] text-xs sm:text-sm font-black text-black dark:text-white uppercase mb-2.5">
                            <span className="text-[#0047ff] mr-1.5">{gIdx + 1}.</span>
                            {group.title}
                          </h5>
                          <ul className="space-y-2">
                            {group.points.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5 font-mono text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed"
                              >
                                <span className="text-[#0047ff] font-black shrink-0">▸</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Standard Description Bullets */
                  <ul className="space-y-2.5 mb-6">
                    {exp.description.map((bullet, bIdx) => (
                      <motion.li
                        key={bIdx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + bIdx * 0.03 }}
                        className="flex items-start gap-2.5 font-mono text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed"
                      >
                        <span className="text-[#0047ff] font-black shrink-0">▸</span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                )}

                {/* Optional Project Result Link */}
                {exp.projectLink && (
                  <div className="mb-5 p-3.5 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="font-mono text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      <span className="uppercase text-[10px] text-zinc-500 dark:text-zinc-400 block">Hasil Proyek</span>
                      <span className="text-black dark:text-white">{exp.projectLink.label}</span>
                    </div>
                    <a
                      href={exp.projectLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#0047ff] text-white border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:bg-black transition-colors shrink-0"
                    >
                      <span>KUNJUNGI WEBSITE</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                    </a>
                  </div>
                )}

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-black/10 dark:border-white/10">
                  {exp.skills.map((skill, sIdx) => (
                    <motion.span
                      key={sIdx}
                      whileHover={{ scale: 1.05 }}
                      className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white font-mono text-[10px] sm:text-xs font-bold text-black dark:text-white uppercase"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
