export interface DownloadCvOptions {
  fileName?: string;
  onProgress?: (status: "idle" | "generating" | "success" | "error", message?: string) => void;
}

const ATTACHED_CV_URL = "/assets/aistudio/cvoff.pdf__1__8faa7719.pdf";

/**
 * Downloads the exact attached CV PDF file (cvoff.pdf) without altering or omitting any content.
 */
export async function downloadCvPdf(options?: DownloadCvOptions): Promise<boolean> {
  const fileName = options?.fileName || "Aditya_Firmansah_CV.pdf";
  const onProgress = options?.onProgress;

  try {
    onProgress?.("generating", "Menyiapkan file CV...");

    const response = await fetch(ATTACHED_CV_URL);
    if (!response.ok) {
      throw new Error(`Gagal memuat file CV (${response.status})`);
    }

    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = fileName;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);

    onProgress?.("success", "CV berhasil diunduh");
    return true;
  } catch (error) {
    console.error("Error downloading CV PDF:", error);
    onProgress?.("error", "CV gagal diunduh. Silakan coba lagi.");
    return false;
  }
}
