import { useState } from "react";
import { ArrowUpRight, Sparkles, LayoutGrid, ExternalLink, Globe, Eye } from "lucide-react";
import { projects } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<"ALL" | "WEB" | "DASHBOARD">("ALL");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "WEB") {
      return project.category.toLowerCase().includes("web");
    }
    if (activeFilter === "DASHBOARD") {
      return project.category.toLowerCase().includes("dashboard") || project.badge.includes("SYSTEM");
    }
    return true;
  });

  return (
    <section id="projects" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Angled Animated Sticker */}
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true }}
            className="inline-block mb-3"
          >
            <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-widest px-3.5 py-1 border-[2.5px] border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]">
              FEATURED WORK
            </span>
          </motion.div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-['Archivo_Black',sans-serif] font-black text-4xl sm:text-5xl md:text-6xl text-black dark:text-white uppercase tracking-tight"
            >
              PROYEK NYATA
            </motion.h2>

            {/* Filter Toggle Pills */}
            <div className="flex items-center gap-2">
              {(["ALL", "WEB", "DASHBOARD"] as const).map((filter) => (
                <motion.button
                  key={filter}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider border-2 border-black dark:border-white transition-all cursor-pointer ${
                    activeFilter === filter
                      ? "bg-[#0047ff] text-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]"
                      : "bg-white dark:bg-zinc-900 text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {filter}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid with Stagger & Rich Hover */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                whileHover={{
                  y: -6,
                  boxShadow: "10px 10px 0px #0047ff"
                }}
                className={`bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-5 sm:p-7 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] flex flex-col justify-between group transition-all duration-300 relative ${
                  project.fullWidth ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Project Image Banner with Zoom & Overlay */}
                  <div
                    className={`relative w-full border-[2.5px] border-black dark:border-white overflow-hidden bg-black mb-5 shadow-[3px_3px_0px_#000] ${
                      project.fullWidth ? "aspect-[16/8.2] sm:aspect-[2/1]" : "aspect-[16/10]"
                    }`}
                  >
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        project.fullWidth ? "object-top" : "object-center"
                      }`}
                    />
                    
                    {/* Badge sticker with spring */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-block bg-white text-black font-['Archivo_Black',sans-serif] font-black text-[10px] sm:text-xs uppercase px-2.5 py-1 border-2 border-black shadow-[2px_2px_0px_#000]">
                        {project.badge}
                      </span>
                    </div>

                    {/* Live indicator dot */}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center gap-1.5 bg-black/80 text-white font-mono text-[9px] font-bold px-2 py-0.5 border border-white/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        LIVE APP
                      </span>
                    </div>
                  </div>

                  {/* Title & Optional Internship Metadata */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-['Archivo_Black',sans-serif] font-black text-2xl sm:text-3xl text-black dark:text-white uppercase tracking-tight group-hover:text-[#0047ff] transition-colors flex items-center gap-2">
                        <span>{project.title}</span>
                        <ArrowUpRight className="w-6 h-6 stroke-[3] shrink-0 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[#0047ff]" />
                      </h3>
                      {project.role && (
                        <p className="font-mono text-xs sm:text-sm font-black italic text-[#0047ff] mt-1">
                          {project.role}
                        </p>
                      )}
                    </div>

                    {project.period && (
                      <span className="inline-block self-start shrink-0 bg-black text-white dark:bg-white dark:text-black font-mono text-[10px] sm:text-xs font-black px-3 py-1 border border-black uppercase tracking-wider shadow-[2px_2px_0px_#0047ff]">
                        {project.period}
                      </span>
                    )}
                  </div>

                  {(project.organization || project.location) && (
                    <div className="mb-5 pb-4 border-b-2 border-black/15 dark:border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      {project.organization && <span>{project.organization}</span>}
                      {project.location && (
                        <span className="shrink-0 inline-block bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white px-2.5 py-0.5 text-[10px] uppercase text-black dark:text-white">
                          {project.location}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Detailed Jobdesk Highlights or Tagline */}
                  {project.highlights && project.highlights.length > 0 ? (
                    <div className="mb-6">
                      <h4 className="font-['Archivo_Black',sans-serif] text-xs sm:text-sm font-black uppercase tracking-wider text-black dark:text-white mb-3">
                        Jobdesk &amp; Tanggung Jawab:
                      </h4>
                      <div
                        className={`grid grid-cols-1 gap-4 ${
                          project.highlights.length > 1 ? "md:grid-cols-2" : ""
                        }`}
                      >
                        {project.highlights.map((group, gIdx) => (
                          <div
                            key={gIdx}
                            className="p-4 bg-zinc-50 dark:bg-zinc-800/70 border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]"
                          >
                            <h5 className="font-['Archivo_Black',sans-serif] text-xs sm:text-sm font-black text-black dark:text-white uppercase mb-2.5 leading-snug">
                              {project.highlights && project.highlights.length > 1 && (
                                <span className="text-[#0047ff] mr-1.5">{gIdx + 1}.</span>
                              )}
                              {group.title}
                            </h5>
                            <ul className="space-y-2">
                              {group.points.map((point, pIdx) => (
                                <li
                                  key={pIdx}
                                  className="flex items-start gap-2 font-mono text-[11px] sm:text-xs font-bold text-zinc-700 dark:text-zinc-300 leading-relaxed"
                                >
                                  <span className="text-[#0047ff] font-black shrink-0">▸</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="font-mono text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-bold leading-relaxed mb-6">
                      {project.tagline || project.description}
                    </p>
                  )}
                </div>

                {/* Card Bottom: Tags & Action Button */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-black dark:border-white bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.linkLabel && (
                    <p className="font-mono text-[11px] font-bold text-zinc-600 dark:text-zinc-400 mb-2">
                      Hasil Proyek: <span className="text-black dark:text-white">{project.linkLabel}</span>
                    </p>
                  )}

                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.97 }}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#0047ff] text-white py-3.5 border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] group-hover:bg-black dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-all"
                  >
                    <span>{project.linkLabel ? "BUKA QURAN INKLUSIF LPMQ" : "BUKA APLIKASI WEB"}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
