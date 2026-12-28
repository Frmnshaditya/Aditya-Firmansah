import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export interface DownloadCvOptions {
  fileName?: string;
  onProgress?: (status: "idle" | "generating" | "success" | "error", message?: string) => void;
}

/**
 * Downloads the portfolio owner's ATS-formatted CV as a professional multi-page A4 PDF file.
 * Completely client-side, high-resolution (2x retina scale), with zero browser print dialogs.
 */
export async function downloadCvPdf(options?: DownloadCvOptions): Promise<boolean> {
  const fileName = options?.fileName || "Aditya_Firmansah_CV.pdf";
  const onProgress = options?.onProgress;

  try {
    onProgress?.("generating", "Menyiapkan dokumen CV...");

    const exportContainer = document.getElementById("hidden-cv-export-container");
    if (!exportContainer) {
      throw new Error("Elemen CV export tidak ditemukan.");
    }

    // Find all page elements inside the export container
    const pageElements = exportContainer.querySelectorAll<HTMLElement>(".cv-pdf-page");
    if (pageElements.length === 0) {
      throw new Error("Halaman CV tidak ditemukan.");
    }

    // Create jsPDF instance in A4 format (210mm x 297mm)
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    for (let i = 0; i < pageElements.length; i++) {
      const pageEl = pageElements[i];

      onProgress?.("generating", `Memproses halaman ${i + 1} dari ${pageElements.length}...`);

      // Render the page using html2canvas with 2x scale for crisp text rendering
      const canvas = await html2canvas(pageEl, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        logging: false,
        imageTimeout: 15000,
        windowWidth: 794,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.98);

      if (i > 0) {
        pdf.addPage("a4", "portrait");
      }

      // Add image filling standard A4 dimensions (210mm x 297mm)
      pdf.addImage(imgData, "JPEG", 0, 0, 210, 297, undefined, "FAST");
    }

    // Save and trigger direct file download
    pdf.save(fileName);

    onProgress?.("success", "CV berhasil diunduh");
    return true;
  } catch (error) {
    console.error("Error generating CV PDF:", error);
    onProgress?.("error", "CV gagal diunduh. Silakan coba lagi.");
    return false;
  }
}
