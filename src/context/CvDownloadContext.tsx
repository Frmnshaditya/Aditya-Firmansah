import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { downloadCvPdf } from "../utils/downloadCvPdf";

interface ToastState {
  show: boolean;
  message: string;
  type: "success" | "error" | "info";
}

interface CvDownloadContextType {
  isDownloading: boolean;
  downloadStatus: "idle" | "generating" | "success" | "error";
  statusMessage: string;
  toast: ToastState | null;
  downloadCv: () => Promise<boolean>;
  hideToast: () => void;
}

const CvDownloadContext = createContext<CvDownloadContextType | undefined>(undefined);

export function CvDownloadProvider({ children }: { children: ReactNode }) {
  const [downloadStatus, setDownloadStatus] = useState<"idle" | "generating" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [toast, setToast] = useState<ToastState | null>(null);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  const downloadCv = useCallback(async (): Promise<boolean> => {
    if (downloadStatus === "generating") {
      return false; // Prevent multiple simultaneous downloads
    }

    setDownloadStatus("generating");
    setStatusMessage("Preparing CV...");

    const success = await downloadCvPdf({
      fileName: "Aditya_Firmansah_CV.pdf",
      onProgress: (status, message) => {
        setDownloadStatus(status);
        if (message) {
          setStatusMessage(message);
        }
      },
    });

    if (success) {
      setDownloadStatus("success");
      setStatusMessage("CV berhasil diunduh");
      setToast({
        show: true,
        message: "CV berhasil diunduh (Aditya_Firmansah_CV.pdf)",
        type: "success",
      });

      // Reset button state after 2.5 seconds
      setTimeout(() => {
        setDownloadStatus("idle");
        setStatusMessage("");
      }, 2500);

      // Auto-hide toast after 4 seconds
      setTimeout(() => {
        setToast((prev) => (prev?.type === "success" ? null : prev));
      }, 4000);

      return true;
    } else {
      setDownloadStatus("error");
      setStatusMessage("CV gagal diunduh");
      setToast({
        show: true,
        message: "CV gagal diunduh. Silakan coba lagi.",
        type: "error",
      });

      setTimeout(() => {
        setDownloadStatus("idle");
        setStatusMessage("");
      }, 3500);

      return false;
    }
  }, [downloadStatus]);

  return (
    <CvDownloadContext.Provider
      value={{
        isDownloading: downloadStatus === "generating",
        downloadStatus,
        statusMessage,
        toast,
        downloadCv,
        hideToast,
      }}
    >
      {children}
    </CvDownloadContext.Provider>
  );
}

export function useCvDownload() {
  const context = useContext(CvDownloadContext);
  if (!context) {
    throw new Error("useCvDownload must be used within a CvDownloadProvider");
  }
  return context;
}
