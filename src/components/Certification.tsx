import { useState, useEffect, useRef, type PointerEvent, type WheelEvent } from "react";
import {
  Globe2,
  CheckCircle,
  X,
  ArrowUpRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  Maximize2,
  MapPin
} from "lucide-react";
import { certifications, languages, additionalInfo } from "../data";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

function getDriveFileId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

function getDriveThumbnailUrl(fileId: string, width = 720): string {
  return `https://lh3.googleusercontent.com/d/${fileId}=w${width}-rj`;
}

function getDrivePreviewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

function getCertDisplayTitle(title: string, issuer: string): string {
  if (issuer.includes("Erlangga")) return "Edutainment Seminar: AI Opportunities";
  if (title.startsWith("Short Class")) return title;
  return `${title} — ${issuer}`;
}

export default function Certification() {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [viewerMode, setViewerMode] = useState<"image" | "drive">("image");
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});
  const [modalImageFailed, setModalImageFailed] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    isDragging: boolean;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
    moved: boolean;
  }>({
    isDragging: false,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    scrollTop: 0,
    moved: false
  });
  const [isDragging, setIsDragging] = useState(false);

  const openModal = (idx: number) => {
    setSelectedCert(idx);
    setZoom(1);
    setModalImageFailed(Boolean(failedImages[idx]));
    setViewerMode(failedImages[idx] ? "drive" : "image");
  };

  const closeModal = () => {
    setSelectedCert(null);
    setZoom(1);
    setViewerMode("image");
    setModalImageFailed(false);
  };

  const changeCert = (nextIdx: number) => {
    const normalized = (nextIdx + certifications.length) % certifications.length;
    setSelectedCert(normalized);
    setZoom(1);
    setModalImageFailed(Boolean(failedImages[normalized]));
    setViewerMode(failedImages[normalized] ? "drive" : "image");
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, left: 0 });
    }
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(MAX_ZOOM, +(prev + ZOOM_STEP).toFixed(2)));
  const handleZoomOut = () => setZoom((prev) => Math.max(MIN_ZOOM, +(prev - ZOOM_STEP).toFixed(2)));
  const handleResetZoom = () => {
    setZoom(1);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (selectedCert === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowRight") {
        changeCert(selectedCert + 1);
      } else if (e.key === "ArrowLeft") {
        changeCert(selectedCert - 1);
      } else if (e.key === "+" || e.key === "=") {
        handleZoomIn();
      } else if (e.key === "-") {
        handleZoomOut();
      } else if (e.key === "0") {
        handleResetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert, failedImages]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1 || !scrollContainerRef.current) return;
    dragStateRef.current = {
      isDragging: true,
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: scrollContainerRef.current.scrollLeft,
      scrollTop: scrollContainerRef.current.scrollTop,
      moved: false
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging || !scrollContainerRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (!dragStateRef.current.moved && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) {
      dragStateRef.current.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    scrollContainerRef.current.scrollLeft = dragStateRef.current.scrollLeft - dx;
    scrollContainerRef.current.scrollTop = dragStateRef.current.scrollTop - dy;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    dragStateRef.current.isDragging = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheelZoom = (e: WheelEvent<HTMLDivElement>) => {
    if (viewerMode !== "image") return;
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      if (e.deltaY < 0) handleZoomIn();
      else handleZoomOut();
    }
  };

  const activeCert = selectedCert !== null ? certifications[selectedCert] : null;
  const activeFileId = activeCert ? getDriveFileId(activeCert.link) : null;

  return (
    <section id="certification" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <div className="inline-block mb-3 -rotate-2">
            <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-widest px-3.5 py-1 border-[2.5px] border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]">
              CERTIFIED SKILLS
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-['Archivo_Black',sans-serif] font-black text-4xl sm:text-5xl md:text-6xl text-black dark:text-white uppercase tracking-tight">
              SERTIFIKASI & PELATIHAN
            </h2>
            <p className="font-mono text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
              Klik sertifikat untuk memperbesar (Zoom)
            </p>
          </div>
        </div>

        {/* Certifications Grid — 2 Certificates per Row with Inline Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {certifications.map((cert, idx) => {
            const fileId = getDriveFileId(cert.link);
            const hasFailed = Boolean(failedImages[idx]);
            const isLoaded = Boolean(loadedImages[idx]);
            const displayTitle = getCertDisplayTitle(cert.title, cert.issuer);

            return (
              <div
                key={idx}
                className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-4 sm:p-6 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] hover:-translate-y-1 hover:shadow-[9px_9px_0px_#0047ff] flex flex-col justify-between group transition-[transform,box-shadow] duration-150"
              >
                <div>
                  {/* Inline Certificate Preview */}
                  {fileId && (
                    <div
                      onClick={() => openModal(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openModal(idx);
                        }
                      }}
                      aria-label={`Perbesar sertifikat ${displayTitle}`}
                      className="relative w-full aspect-[1.42/1] bg-zinc-100 dark:bg-zinc-950 border-[2.5px] border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] overflow-hidden mb-5 cursor-zoom-in"
                    >
                      {!hasFailed ? (
                        <>
                          {!isLoaded && (
                            <div className="absolute inset-0 flex items-center justify-center bg-zinc-100 dark:bg-zinc-900">
                              <span className="font-mono text-[11px] font-bold uppercase text-zinc-500">
                                Memuat sertifikat...
                              </span>
                            </div>
                          )}
                          <img
                            src={getDriveThumbnailUrl(fileId, 720)}
                            alt={`Sertifikat ${displayTitle}`}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                            onLoad={() =>
                              setLoadedImages((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }))
                            }
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [idx]: true }))
                            }
                            className={`w-full h-full object-contain p-1.5 transition-transform duration-200 group-hover:scale-[1.02] ${
                              isLoaded ? "opacity-100" : "opacity-0"
                            }`}
                          />
                        </>
                      ) : (
                        <iframe
                          src={getDrivePreviewUrl(fileId)}
                          title={`Preview Sertifikat ${displayTitle}`}
                          loading="lazy"
                          className="w-full h-full border-0 bg-white"
                          allow="autoplay"
                        />
                      )}

                      {/* Bottom-left Badge Overlay */}
                      <div className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 bg-black/85 text-white font-mono text-[10px] font-bold uppercase px-2.5 py-1 border border-white/60 group-hover:bg-[#0047ff] transition-colors">
                          <ZoomIn className="w-3.5 h-3.5" />
                          ZOOM
                        </span>
                      </div>

                      {/* Subtle Fullscreen Indicator on Hover */}
                      <div className="absolute top-2.5 right-2.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000]">
                          <Maximize2 className="w-4 h-4 stroke-[2.5]" />
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Badge & Date */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b-2 border-black dark:border-white">
                    <span className="bg-[#0047ff] text-white font-mono text-[11px] font-black px-2.5 py-0.5 border border-black uppercase tracking-wider shadow-[2px_2px_0px_#000]">
                      {cert.title.startsWith("Short Class") ? "Short Class" : cert.title}
                    </span>
                    <span className="font-mono text-xs font-black text-zinc-600 dark:text-zinc-400 uppercase">
                      {cert.date}
                    </span>
                  </div>

                  {/* Explanation below certificate */}
                  <h4 className="font-['Archivo_Black',sans-serif] font-black text-base sm:text-lg text-black dark:text-white uppercase mb-1.5 leading-snug">
                    {displayTitle}
                  </h4>

                  <p className="font-mono text-[11px] sm:text-xs font-bold text-[#0047ff] uppercase tracking-wider mb-3 leading-relaxed">
                    Penyelenggara: {cert.issuer}
                  </p>

                  {cert.description && (
                    <p className="font-mono text-xs text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed mb-5">
                      {cert.description}
                    </p>
                  )}
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t-2 border-black dark:border-white flex flex-wrap items-center justify-between gap-2.5">
                  <span className="font-mono text-[11px] font-black uppercase text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{cert.location || "Online / Web"}</span>
                  </span>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {fileId && (
                      <button
                        type="button"
                        onClick={() => openModal(idx)}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#0047ff] text-white border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] font-black text-[11px] uppercase tracking-wider shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:bg-black dark:hover:bg-white dark:hover:text-black active:scale-[0.97] transition-colors cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>ZOOM</span>
                      </button>
                    )}

                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-black text-white dark:bg-white dark:text-black border-2 border-black font-['Archivo_Black',sans-serif] font-black text-[11px] uppercase tracking-wider hover:bg-[#0047ff] hover:text-white dark:hover:bg-[#0047ff] dark:hover:text-white active:scale-[0.97] transition-colors"
                      >
                        <span>DRIVE</span>
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certificate Zoom Lightbox Modal */}
        {activeCert && selectedCert !== null && (
          <div
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-zinc-900 border-[3.5px] border-black dark:border-white p-4 sm:p-6 max-w-5xl w-full shadow-[10px_10px_0px_#0047ff] relative max-h-[94vh] flex flex-col overflow-hidden"
            >
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-3 pb-3 mb-3 border-b-2 border-black dark:border-white shrink-0">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="inline-block bg-[#0047ff] text-white font-mono text-[10px] font-black uppercase px-2 py-0.5 border border-black">
                        {activeCert.title.startsWith("Short Class") ? "Short Class" : activeCert.title}
                      </span>
                      <span className="font-mono text-[11px] font-black text-zinc-600 dark:text-zinc-400">
                        {selectedCert + 1} / {certifications.length} • {activeCert.date}
                      </span>
                    </div>
                    <h3 className="font-['Archivo_Black',sans-serif] text-base sm:text-xl font-black uppercase text-black dark:text-white leading-tight truncate">
                      {getCertDisplayTitle(activeCert.title, activeCert.issuer)}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Tutup tampilan sertifikat"
                    className="p-2 bg-black text-white dark:bg-white dark:text-black border-2 border-black cursor-pointer hover:bg-[#0047ff] hover:text-white transition-colors shrink-0"
                  >
                    <X className="w-5 h-5 stroke-[3]" />
                  </button>
                </div>

                {/* Zoom & Mode Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setViewerMode("image")}
                      disabled={modalImageFailed}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-[11px] font-black uppercase border-2 border-black dark:border-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        viewerMode === "image"
                          ? "bg-[#0047ff] text-white shadow-[2px_2px_0px_#000]"
                          : "bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white"
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Gambar HD</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewerMode("drive")}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-[11px] font-black uppercase border-2 border-black dark:border-white transition-colors cursor-pointer ${
                        viewerMode === "drive"
                          ? "bg-[#0047ff] text-white shadow-[2px_2px_0px_#000]"
                          : "bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white"
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Viewer Drive</span>
                    </button>
                  </div>

                  {viewerMode === "image" && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleZoomOut}
                        disabled={zoom <= MIN_ZOOM}
                        aria-label="Perkecil"
                        className="p-1.5 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border-2 border-black dark:border-white hover:bg-[#0047ff] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <ZoomOut className="w-4 h-4 stroke-[2.5]" />
                      </button>
                      <span className="min-w-[54px] text-center font-mono text-xs font-black bg-black text-white dark:bg-white dark:text-black px-2 py-1 border-2 border-black">
                        {Math.round(zoom * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={handleZoomIn}
                        disabled={zoom >= MAX_ZOOM}
                        aria-label="Perbesar"
                        className="p-1.5 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border-2 border-black dark:border-white hover:bg-[#0047ff] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <ZoomIn className="w-4 h-4 stroke-[2.5]" />
                      </button>
                      <button
                        type="button"
                        onClick={handleResetZoom}
                        disabled={zoom === 1}
                        aria-label="Reset zoom"
                        className="p-1.5 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border-2 border-black dark:border-white hover:bg-[#0047ff] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Zoomable Viewer Area */}
                <div className="relative flex-1 min-h-[280px] sm:min-h-[400px] bg-zinc-950 border-[2.5px] border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] overflow-hidden mb-3">
                  {activeFileId && viewerMode === "image" && !modalImageFailed ? (
                    <div
                      ref={scrollContainerRef}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      onWheel={handleWheelZoom}
                      className={`w-full h-[52vh] sm:h-[56vh] overflow-auto flex ${
                        zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in items-center justify-center"
                      }`}
                    >
                      <img
                        src={getDriveThumbnailUrl(activeFileId, 1600)}
                        alt={`Sertifikat ${getCertDisplayTitle(activeCert.title, activeCert.issuer)}`}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        draggable={false}
                        onError={() => {
                          setModalImageFailed(true);
                          setViewerMode("drive");
                        }}
                        onClick={() => {
                          if (dragStateRef.current.moved) return;
                          setZoom((prev) => (prev === 1 ? 2 : 1));
                        }}
                        style={{
                          width: `${zoom * 100}%`,
                          maxWidth: zoom === 1 ? "100%" : "none",
                          height: zoom === 1 ? "100%" : "auto"
                        }}
                        className="object-contain select-none shrink-0 m-auto p-2"
                      />
                    </div>
                  ) : activeFileId ? (
                    <iframe
                      src={getDrivePreviewUrl(activeFileId)}
                      title={`Preview Sertifikat ${getCertDisplayTitle(activeCert.title, activeCert.issuer)}`}
                      className="w-full h-[52vh] sm:h-[56vh] border-0 bg-white"
                      allow="autoplay"
                    />
                  ) : null}

                  {/* Prev / Next Arrows */}
                  <button
                    type="button"
                    onClick={() => changeCert(selectedCert - 1)}
                    aria-label="Sertifikat sebelumnya"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 bg-white text-black border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-[#0047ff] hover:text-white transition-colors cursor-pointer z-10"
                  >
                    <ChevronLeft className="w-5 h-5 stroke-[3]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => changeCert(selectedCert + 1)}
                    aria-label="Sertifikat berikutnya"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-white text-black border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-[#0047ff] hover:text-white transition-colors cursor-pointer z-10"
                  >
                    <ChevronRight className="w-5 h-5 stroke-[3]" />
                  </button>

                  {viewerMode === "image" && (
                    <span className="hidden sm:inline-block absolute bottom-2.5 left-1/2 -translate-x-1/2 bg-black/80 text-white font-mono text-[10px] font-bold px-2.5 py-1 border border-white/40 pointer-events-none">
                      {zoom > 1 ? "Geser untuk melihat bagian lain • Klik untuk reset" : "Klik gambar atau tombol + untuk memperbesar"}
                    </span>
                  )}
                </div>

                {/* Explanation inside Modal */}
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white mb-3 shrink-0 max-h-28 overflow-y-auto">
                  <p className="font-mono text-[11px] font-bold text-[#0047ff] uppercase mb-1">
                    Penyelenggara: {activeCert.issuer}
                  </p>
                  {activeCert.description && (
                    <p className="font-mono text-xs font-bold text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      {activeCert.description}
                    </p>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
                  {activeCert.link ? (
                    <a
                      href={activeCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0047ff] text-white border-2 border-black dark:border-white font-['Archivo_Black',sans-serif] text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:bg-black transition-colors"
                    >
                      <span>BUKA DI GOOGLE DRIVE</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                    </a>
                  ) : (
                    <div />
                  )}

                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border-2 border-black dark:border-white font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                  >
                    TUTUP
                  </button>
                </div>
              </div>
            </div>
          )}

        {/* Languages & Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Languages */}
          <div className="bg-zinc-50 dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff]">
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
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 bg-white dark:bg-zinc-800 border-2 border-black dark:border-white font-mono text-xs font-bold text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] transition-transform duration-150 hover:translate-x-0.5"
                >
                  <span className="uppercase">{lang.name}</span>
                  <span className="bg-[#0047ff] text-white px-2 py-0.5 text-[10px] uppercase font-black shadow-[1px_1px_0px_#000]">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-zinc-50 dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff]">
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
                <div
                  key={idx}
                  className="flex items-start gap-2.5 font-mono text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-transform duration-150 hover:translate-x-0.5"
                >
                  <span className="text-[#0047ff] font-black text-sm">✓</span>
                  <span>{info}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
