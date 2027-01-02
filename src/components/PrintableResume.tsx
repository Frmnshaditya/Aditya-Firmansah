import { useEffect } from "react";
import { X, Download, FileText, Loader2, Check } from "lucide-react";
import { useCvDownload } from "../context/CvDownloadContext";
import CvDocument from "./CvDocument";

interface PrintableResumeProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrintableResume({ isOpen, onClose }: PrintableResumeProps) {
  const { downloadCv, isDownloading, downloadStatus, statusMessage } = useCvDownload();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 flex items-center justify-center p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-zinc-950 w-full max-w-4xl shadow-[8px_8px_0px_#0047ff] border-[3px] border-black dark:border-white flex flex-col max-h-[92vh] overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 border-b-2 border-black dark:border-white flex items-center justify-between bg-zinc-50 dark:bg-zinc-900">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-['Archivo_Black',sans-serif] font-black text-black dark:text-white text-sm sm:text-base uppercase leading-tight">
                Curriculum Vitae (CV) ATS
              </h3>
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono font-bold">
                Format A4 • 2 Halaman
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 bg-black text-white dark:bg-white dark:text-black border-2 border-black hover:bg-[#0047ff] hover:text-white transition-colors cursor-pointer"
            aria-label="Tutup pratinjau"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Actions Bar */}
        <div className="px-5 py-3 bg-white dark:bg-zinc-950 border-b-2 border-black dark:border-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
          <span className="text-zinc-700 dark:text-zinc-300 font-bold">
            File unduhan: <strong className="text-black dark:text-white">Aditya_Firmansah_CV.pdf</strong>
          </span>

          <button
            type="button"
            onClick={() => downloadCv()}
            disabled={isDownloading}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0047ff] hover:bg-black text-white border-2 border-black font-['Archivo_Black',sans-serif] font-black uppercase tracking-wider text-xs cursor-pointer transition-colors shrink-0 disabled:opacity-70 shadow-[2px_2px_0px_#000]"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{statusMessage || "Menyiapkan CV..."}</span>
              </>
            ) : downloadStatus === "success" ? (
              <>
                <Check className="w-4 h-4" />
                <span>CV Berhasil Diunduh</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Unduh PDF</span>
              </>
            )}
          </button>
        </div>

        {/* Live 2-Page CV Preview matching exact attached PDF */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-zinc-200 dark:bg-zinc-900">
          <div className="mx-auto w-fit">
            <CvDocument />
          </div>
        </div>
      </div>
    </div>
  );
}
