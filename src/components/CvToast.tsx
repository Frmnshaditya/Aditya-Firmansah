import React from "react";
import { CheckCircle2, AlertCircle, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCvDownload } from "../context/CvDownloadContext";

export default function CvToast() {
  const { toast, hideToast, isDownloading, statusMessage } = useCvDownload();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none px-4 w-full max-w-md">
      <AnimatePresence>
        {/* Active Generating Notification */}
        {isDownloading && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-3 border border-slate-700 dark:border-slate-300 shadow-2xl flex items-center gap-3 text-xs font-mono font-bold tracking-wide"
          >
            <Loader2 className="w-4 h-4 animate-spin text-blue-400 dark:text-blue-600 shrink-0" />
            <span>{statusMessage || "Preparing CV..."}</span>
          </motion.div>
        )}

        {/* Success or Error Toast */}
        {toast && toast.show && !isDownloading && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto px-4 py-3 border shadow-2xl flex items-center justify-between gap-3 text-xs font-mono font-semibold max-w-full ${
              toast.type === "success"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-emerald-500/50"
                : "bg-red-950 text-red-100 border-red-800"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              )}
              <span className="truncate">{toast.message}</span>
            </div>
            <button
              onClick={hideToast}
              className="p-1 hover:opacity-75 transition-opacity cursor-pointer shrink-0 ml-2"
              aria-label="Tutup notifikasi"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
