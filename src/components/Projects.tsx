import { useState, useEffect } from "react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { projects, type Project } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<"ALL" | "WEB" | "DASHBOARD" | "FREELANCE">("ALL");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openGallery = (project: Project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const closeGallery = () => {
    setSelectedProject(null);
    setActiveImageIndex(0);
  };

  useEffect(() => {
    if (!selectedProject || !selectedProject.gallery?.length) return;

    const total = selectedProject.gallery.length;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeGallery();
      } else if (e.key === "ArrowRight") {
        setActiveImageIndex((prev) => (prev + 1) % total);
      } else if (e.key === "ArrowLeft") {
        setActiveImageIndex((prev) => (prev - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "WEB") {
      return project.category.toLowerCase().includes("web");
    }
    if (activeFilter === "DASHBOARD") {
      return project.category.toLowerCase().includes("dashboard") || project.badge.includes("SYSTEM");
    }
    if (activeFilter === "FREELANCE") {
      return project.category.toLowerCase().includes("freelance") || project.badge.includes("FREELANCE");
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
            <div className="flex flex-wrap items-center gap-2">
              {(["ALL", "WEB", "DASHBOARD", "FREELANCE"] as const).map((filter) => (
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
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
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
                onClick={project.gallery?.length ? () => openGallery(project) : undefined}
                className={`bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-5 sm:p-7 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] hover:-translate-y-1 hover:shadow-[9px_9px_0px_#0047ff] flex flex-col justify-between group transition-[transform,box-shadow] duration-150 relative ${
                  project.fullWidth ? "md:col-span-2" : ""
                } ${project.gallery?.length ? "cursor-pointer" : ""}`}
              >
                <div>
                  {/* Project Image Banner with Zoom & Overlay */}
                  <div
                    className={`relative w-full border-[2.5px] border-black dark:border-white overflow-hidden bg-black mb-5 shadow-[3px_3px_0px_#000] ${
                      project.fullWidth ? "aspect-[16/8.2] sm:aspect-[2/1]" : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03] ${
                        project.fullWidth ? "object-top" : "object-center"
                      }`}
                    />
                    
                    {/* Badge sticker */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-block bg-white text-black font-['Archivo_Black',sans-serif] font-black text-[10px] sm:text-xs uppercase px-2.5 py-1 border-2 border-black shadow-[2px_2px_0px_#000]">
                        {project.badge}
                      </span>
                    </div>

                    {/* Live indicator dot / Gallery photo count */}
                    <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5">
                      {project.gallery && project.gallery.length > 0 && (
                        <span className="inline-flex items-center gap-1 bg-[#0047ff] text-white font-mono text-[9px] font-bold px-2 py-0.5 border border-white/60">
                          <Images className="w-3 h-3" />
                          {project.gallery.length} FOTO
                        </span>
                      )}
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

                  {project.gallery && project.gallery.length > 0 ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        openGallery(project);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#0047ff] text-white py-3.5 border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] group-hover:bg-black dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-all cursor-pointer"
                    >
                      <Images className="w-4 h-4 stroke-[2.5]" />
                      <span>LIHAT GALERI &amp; DETAIL</span>
                    </motion.button>
                  ) : (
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
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Gallery Popup Modal */}
        <AnimatePresence>
          {selectedProject && selectedProject.gallery && selectedProject.gallery.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeGallery}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
            >
              <motion.div
                initial={{ scale: 0.92, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.92, y: 20, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-zinc-900 border-[3.5px] border-black dark:border-white p-5 sm:p-7 max-w-4xl w-full shadow-[12px_12px_0px_#0047ff] relative max-h-[92vh] overflow-y-auto"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b-2 border-black dark:border-white">
                  <div>
                    <span className="inline-block bg-[#0047ff] text-white font-mono text-[10px] font-black uppercase px-2.5 py-0.5 border border-black mb-2">
                      {selectedProject.badge}
                    </span>
                    <h3 className="font-['Archivo_Black',sans-serif] text-xl sm:text-2xl font-black uppercase text-black dark:text-white leading-tight">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={closeGallery}
                    aria-label="Tutup galeri"
                    className="p-2 bg-black text-white dark:bg-white dark:text-black border-2 border-black cursor-pointer hover:bg-[#0047ff] hover:text-white transition-colors shrink-0"
                  >
                    <X className="w-5 h-5 stroke-[3]" />
                  </button>
                </div>

                {/* Main Image Viewer */}
                <div className="relative bg-zinc-950 border-[2.5px] border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] mb-4">
                  <div className="aspect-[16/9] w-full flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={selectedProject.gallery[activeImageIndex].src}
                        src={selectedProject.gallery[activeImageIndex].src}
                        alt={selectedProject.gallery[activeImageIndex].caption}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-full object-contain"
                      />
                    </AnimatePresence>
                  </div>

                  {/* Image Label & Counter */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    {selectedProject.gallery[activeImageIndex].label && (
                      <span className="bg-white text-black font-['Archivo_Black',sans-serif] text-[10px] font-black uppercase px-2.5 py-1 border-2 border-black shadow-[2px_2px_0px_#000]">
                        {selectedProject.gallery[activeImageIndex].label}
                      </span>
                    )}
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="bg-black/85 text-white font-mono text-[10px] font-bold px-2.5 py-1 border border-white/40">
                      {activeImageIndex + 1} / {selectedProject.gallery.length}
                    </span>
                  </div>

                  {/* Prev / Next Arrows */}
                  {selectedProject.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex(
                            (prev) => (prev - 1 + selectedProject.gallery!.length) % selectedProject.gallery!.length
                          )
                        }
                        aria-label="Foto sebelumnya"
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white text-black border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-[#0047ff] hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5 stroke-[3]" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex((prev) => (prev + 1) % selectedProject.gallery!.length)
                        }
                        aria-label="Foto berikutnya"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white text-black border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-[#0047ff] hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5 stroke-[3]" />
                      </button>
                    </>
                  )}
                </div>

                {/* Active Caption */}
                <div className="p-3.5 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white mb-4">
                  <p className="font-mono text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-200 leading-relaxed">
                    {selectedProject.gallery[activeImageIndex].caption}
                  </p>
                </div>

                {/* Thumbnail Strip */}
                {selectedProject.gallery.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-2 mb-5">
                    {selectedProject.gallery.map((item, tIdx) => (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setActiveImageIndex(tIdx)}
                        className={`relative shrink-0 w-28 sm:w-32 aspect-[16/10] border-2 overflow-hidden bg-zinc-950 transition-all cursor-pointer ${
                          activeImageIndex === tIdx
                            ? "border-[#0047ff] shadow-[3px_3px_0px_#0047ff] opacity-100"
                            : "border-black dark:border-white opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.label || item.caption}
                          className="w-full h-full object-cover"
                        />
                        {item.label && (
                          <span className="absolute bottom-0 inset-x-0 bg-black/80 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 truncate text-left">
                            {item.label}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t-2 border-black dark:border-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0047ff] text-white border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:bg-black transition-colors"
                  >
                    <span>KUNJUNGI WEBSITE</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                  </a>

                  <button
                    type="button"
                    onClick={closeGallery}
                    className="px-5 py-3 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border-2 border-black dark:border-white font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                  >
                    TUTUP
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
