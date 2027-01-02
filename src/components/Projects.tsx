import { useState, useEffect } from "react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight, Images, Eye, Github } from "lucide-react";
import { projects, type Project } from "../data";

type FilterOption = "ALL" | "PROFESSIONAL" | "PERSONAL" | "FREELANCE";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openDetails = (project: Project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const closeDetails = () => {
    setSelectedProject(null);
    setActiveImageIndex(0);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const total = selectedProject.gallery?.length || 1;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDetails();
      } else if (total > 1 && e.key === "ArrowRight") {
        setActiveImageIndex((prev) => (prev + 1) % total);
      } else if (total > 1 && e.key === "ArrowLeft") {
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
    if (activeFilter === "PROFESSIONAL") return project.category === "Professional Project";
    if (activeFilter === "PERSONAL") return project.category === "Personal Project";
    if (activeFilter === "FREELANCE") return project.category === "Freelance";
    return true;
  });

  const modalGallery =
    selectedProject?.gallery && selectedProject.gallery.length > 0
      ? selectedProject.gallery
      : selectedProject
      ? [
          {
            src: selectedProject.image,
            label: "Tampilan Web",
            caption: selectedProject.description
          }
        ]
      : [];

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 bg-zinc-50 dark:bg-zinc-950 transition-colors border-b-2 border-black dark:border-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] mb-3">
            04 • FEATURED PROJECTS
          </span>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <h2 className="font-['Archivo_Black',sans-serif] font-black text-3xl sm:text-4xl md:text-5xl text-black dark:text-white uppercase tracking-tight">
                SELECTED WORKS
              </h2>
              <p className="font-mono text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 mt-2">
                Proyek profesional, aplikasi web mandiri, dan layanan freelance yang telah dikembangkan.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {(["ALL", "PROFESSIONAL", "PERSONAL", "FREELANCE"] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 font-mono text-[11px] font-black uppercase tracking-wider border-2 border-black dark:border-white transition-colors cursor-pointer ${
                    activeFilter === filter
                      ? "bg-[#0047ff] text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff]"
                      : "bg-white dark:bg-zinc-900 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-5 sm:p-6 shadow-[5px_5px_0px_#000] dark:shadow-[5px_5px_0px_#fff] hover:-translate-y-1 hover:shadow-[8px_8px_0px_#0047ff] flex flex-col justify-between group transition-[transform,box-shadow] duration-150"
            >
              <div>
                {/* Screenshot-first Banner */}
                <div
                  onClick={() => openDetails(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openDetails(project);
                    }
                  }}
                  className="relative w-full aspect-[16/10] border-2 border-black dark:border-white overflow-hidden bg-zinc-950 mb-5 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                  />

                  {/* Badges kept at bottom-left corner across all cards */}
                  <div className="absolute bottom-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
                    {project.gallery && project.gallery.length > 0 && (
                      <span className="inline-flex items-center gap-1 bg-[#0047ff] text-white font-mono text-[10px] font-bold px-2 py-0.5 border border-white/70">
                        <Images className="w-3 h-3" />
                        {project.gallery.length} FOTO
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 bg-black/85 text-white font-mono text-[10px] font-bold px-2 py-0.5 border border-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {project.badge}
                    </span>
                  </div>
                </div>

                {/* Project Number, Title & Org */}
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="font-mono text-[11px] font-black text-[#0047ff] uppercase tracking-wider block">
                      {project.number} — {project.category}
                    </span>
                    <h3 className="font-['Archivo_Black',sans-serif] font-black text-xl sm:text-2xl text-black dark:text-white uppercase tracking-tight leading-snug">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {project.organization && (
                  <p className="font-mono text-[11px] font-bold text-zinc-600 dark:text-zinc-400 uppercase mb-3">
                    {project.organization}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Contributions / Focus Points */}
                {project.contributions && project.contributions.length > 0 && (
                  <div className="mb-5 p-3.5 bg-zinc-50 dark:bg-zinc-800/70 border-2 border-black dark:border-white">
                    <h4 className="font-mono text-[10px] font-black uppercase tracking-wider text-black dark:text-white mb-2">
                      {project.contributionsTitle || "Kontribusi"}:
                    </h4>
                    <ul className="space-y-1.5">
                      {project.contributions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-mono text-[11px] font-bold text-zinc-700 dark:text-zinc-300 leading-snug"
                        >
                          <span className="text-[#0047ff] font-black shrink-0">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Bottom: Tech Tags & Action Buttons */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 border border-black dark:border-white bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openDetails(project)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white dark:bg-zinc-800 text-black dark:text-white py-2.5 px-4 border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] font-black text-[11px] uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>VIEW DETAILS</span>
                  </button>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#0047ff] text-white py-2.5 px-4 border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] font-black text-[11px] uppercase tracking-wider hover:bg-black dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    <span>LIVE WEBSITE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                  </a>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-black text-white py-2.5 px-3.5 border-2 border-black font-['Archivo_Black',sans-serif] font-black text-[11px] uppercase tracking-wider hover:bg-[#0047ff] transition-colors"
                      aria-label={`GitHub repository ${project.title}`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Details / Gallery Popup Modal */}
        {selectedProject && modalGallery.length > 0 && (
          <div
            onClick={closeDetails}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-5 sm:p-7 max-w-4xl w-full shadow-[10px_10px_0px_#0047ff] relative max-h-[92vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b-2 border-black dark:border-white">
                <div>
                  <span className="inline-block bg-[#0047ff] text-white font-mono text-[10px] font-black uppercase px-2.5 py-0.5 border border-black mb-2">
                    {selectedProject.number} • {selectedProject.badge}
                  </span>
                  <h3 className="font-['Archivo_Black',sans-serif] text-xl sm:text-2xl font-black uppercase text-black dark:text-white leading-tight">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.organization && (
                    <p className="font-mono text-xs font-bold text-zinc-600 dark:text-zinc-400 mt-1">
                      {selectedProject.organization}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeDetails}
                  aria-label="Tutup detail proyek"
                  className="p-2 bg-black text-white dark:bg-white dark:text-black border-2 border-black cursor-pointer hover:bg-[#0047ff] hover:text-white transition-colors shrink-0"
                >
                  <X className="w-5 h-5 stroke-[3]" />
                </button>
              </div>

              {/* Main Image Viewer */}
              <div className="relative bg-zinc-950 border-2 border-black dark:border-white mb-4">
                <div className="aspect-[16/9] w-full flex items-center justify-center overflow-hidden">
                  <img
                    src={modalGallery[activeImageIndex].src}
                    alt={modalGallery[activeImageIndex].caption}
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  {modalGallery[activeImageIndex].label && (
                    <span className="bg-white text-black font-['Archivo_Black',sans-serif] text-[10px] font-black uppercase px-2.5 py-1 border-2 border-black">
                      {modalGallery[activeImageIndex].label}
                    </span>
                  )}
                  <span className="bg-black/85 text-white font-mono text-[10px] font-bold px-2.5 py-1 border border-white/40">
                    {activeImageIndex + 1} / {modalGallery.length}
                  </span>
                </div>

                {modalGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) => (prev - 1 + modalGallery.length) % modalGallery.length)
                      }
                      aria-label="Foto sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#0047ff] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5 stroke-[3]" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) => (prev + 1) % modalGallery.length)
                      }
                      aria-label="Foto berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#0047ff] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5 stroke-[3]" />
                    </button>
                  </>
                )}
              </div>

              {/* Active Caption & Contributions */}
              <div className="p-3.5 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white mb-4">
                <p className="font-mono text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {modalGallery[activeImageIndex].caption}
                </p>
              </div>

              {selectedProject.contributions && selectedProject.contributions.length > 0 && (
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800/60 border-2 border-black dark:border-white mb-4">
                  <h4 className="font-mono text-[11px] font-black uppercase text-[#0047ff] mb-2">
                    {selectedProject.contributionsTitle || "Kontribusi"}:
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-1.5">
                    {selectedProject.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-mono text-xs font-bold text-zinc-800 dark:text-zinc-200"
                      >
                        <span className="text-[#0047ff] font-black shrink-0">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Thumbnail Strip */}
              {modalGallery.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 mb-5">
                  {modalGallery.map((item, tIdx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveImageIndex(tIdx)}
                      className={`relative shrink-0 w-28 sm:w-32 aspect-[16/10] border-2 overflow-hidden bg-zinc-950 transition-opacity cursor-pointer ${
                        activeImageIndex === tIdx
                          ? "border-[#0047ff] shadow-[2px_2px_0px_#0047ff] opacity-100"
                          : "border-black dark:border-white opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.label || item.caption}
                        decoding="async"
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

              {/* Modal Footer */}
              <div className="pt-4 border-t-2 border-black dark:border-white flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0047ff] text-white border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_#000] hover:bg-black transition-colors"
                  >
                    <span>LIVE WEBSITE</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                  </a>

                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-black text-white border-2 border-black font-['Archivo_Black',sans-serif] text-xs font-black uppercase tracking-wider hover:bg-[#0047ff] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GITHUB</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeDetails}
                  className="px-5 py-2.5 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border-2 border-black dark:border-white font-mono text-xs font-black uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                >
                  TUTUP
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
