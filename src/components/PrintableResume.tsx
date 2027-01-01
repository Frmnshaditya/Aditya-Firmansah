import { useEffect } from "react";
import { X, Download, FileText, Loader2, Check } from "lucide-react";
import { profileData, workExperiences, educationList, certifications } from "../data";
import { useCvDownload } from "../context/CvDownloadContext";

interface PrintableResumeProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrintableResume({ isOpen, onClose }: PrintableResumeProps) {
  const { downloadCv, isDownloading, downloadStatus, statusMessage } = useCvDownload();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "auto";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
    >
      {/* Modal Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-950 rounded-none w-full max-w-4xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/30">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-none">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-medium text-slate-900 dark:text-white text-base leading-tight">
                Curriculum Vitae (CV) ATS
              </h3>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
                Format Standar Profesional A4 • Siap Diunduh Langsung
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-none hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            aria-label="Tutup pratinjau"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Actions Panel */}
        <div className="px-6 py-3.5 bg-slate-50 dark:bg-slate-900/10 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-800 dark:text-slate-300">
          <span className="flex items-center gap-1.5 font-medium leading-relaxed">
            <span>Klik tombol unduh untuk mendapatkan file PDF dokumen <strong>Aditya_Firmansah_CV.pdf</strong>.</span>
          </span>
          <button
            onClick={() => downloadCv()}
            disabled={isDownloading}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 text-white font-bold uppercase tracking-widest text-[11px] rounded-none cursor-pointer transition-all shrink-0 disabled:opacity-70 shadow-sm"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-400 dark:text-blue-600" />
                <span>{statusMessage || "Preparing CV..."}</span>
              </>
            ) : downloadStatus === "success" ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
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

        {/* Modal Scrollable Content Container (ATS CV preview container) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-zinc-100 dark:bg-zinc-950">
          {/* Printable Sheet (Standard A4 ratio mockup) */}
          <div className="bg-white text-zinc-900 p-8 sm:p-12 mx-auto shadow-sm border border-zinc-200 w-full max-w-[210mm] text-left leading-normal font-sans text-xs">
            {/* CV HEADER */}
            <div className="flex gap-6 items-start border-b-2 border-zinc-900 pb-5 mb-6">
              {/* Photo on left matching CV */}
              <div className="w-24 h-32 bg-zinc-100 border border-zinc-200 overflow-hidden shrink-0 rounded-2xl">
                <img
                  src={profileData.avatar}
                  alt={profileData.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Name & Contact Info on Right */}
              <div className="flex-1">
                <h1 className="font-serif text-3xl font-bold tracking-wide uppercase text-zinc-950 mb-1">
                  {profileData.name}
                </h1>

                {/* Horizontal Divider Line under Name */}
                <div className="h-[1px] bg-zinc-400 my-2" />

                {/* Contacts */}
                <div className="text-[11px] text-zinc-700 font-sans mt-2 space-y-1">
                  <div className="flex justify-between max-w-md font-semibold">
                    <span>{profileData.email}</span>
                    <span>085285538963</span>
                  </div>
                  <div className="font-semibold">Pondok Aren, Tangerang Selatan, Banten</div>
                </div>
              </div>
            </div>

            {/* SINGLE-COLUMN RESUME BODY */}
            <div className="space-y-6">
              {/* PROFESSIONAL SUMMARY */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  PROFESSIONAL SUMMARY
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <p className="text-zinc-700 text-xs leading-relaxed text-justify">
                  {profileData.bio}
                </p>
              </div>

              {/* EDUCATION */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  EDUCATION
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <div className="space-y-3">
                  <div>
                    <span className="font-bold text-zinc-900 text-xs block">
                      Universitas Indraprasta PGRI (UNINDRA)
                    </span>
                    <span className="text-zinc-700 text-xs block mt-0.5">
                      Program Studi Sistem Informasi (S1) · Semester 7 (Aktif)
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-zinc-900 text-xs block">
                      SMA IT Al-Quraniyyah
                    </span>
                    <div className="flex justify-between text-zinc-700 text-xs mt-0.5">
                      <span>Jurusan IPA</span>
                      <span className="font-mono text-[11px] font-semibold text-zinc-500">
                        2020 – 2023
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SOFT SKILLS */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  SOFT SKILLS
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <ul className="list-disc pl-4 grid grid-cols-2 gap-y-1 text-zinc-700 text-xs">
                  <li>Komunikasi</li>
                  <li>Pelayanan pelanggan</li>
                  <li>Kerja tim</li>
                  <li>Disiplin & tepat waktu</li>
                  <li>Tanggung jawab kerja</li>
                  <li>Mampu mengikuti SOP</li>
                  <li className="col-span-2">Cepat belajar dan beradaptasi</li>
                </ul>
              </div>

              {/* ADDITIONAL SKILLS */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  ADDITIONAL SKILLS
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <ul className="list-disc pl-4 grid grid-cols-2 gap-y-1 text-zinc-700 text-xs">
                  <li>Microsoft Office</li>
                  <li>Pengoperasian komputer</li>
                  <li>Pengoperasian Figma</li>
                  <li>Administrasi digital</li>
                  <li>Penggunaan internet dan email</li>
                  <li>Penginputan Data</li>
                </ul>
              </div>

              {/* WORK EXPERIENCE */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  WORK EXPERIENCE
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <div className="space-y-4">
                  {/* Runner */}
                  <div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-zinc-900">Runner – Chong Qing Hot Pot</span>
                      <span className="font-mono text-[11px] font-semibold text-zinc-500">2024</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 mt-1.5 text-zinc-600 text-xs">
                      <li>Membantu operasional harian</li>
                      <li>Bekerja cepat, rapi, dan mengikuti SOP</li>
                      <li>Menjaga kedisiplinan waktu dan tanggung jawab kerja</li>
                    </ul>
                  </div>

                  {/* Admin Media Sosial */}
                  <div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-zinc-900">
                        Admin Media Sosial – Nafa Laundry
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-zinc-500">
                        Februari 2025 – Agustus 2025 (7 Bulan)
                      </span>
                    </div>
                    <p className="mt-1.5 text-zinc-600 text-xs leading-relaxed text-justify">
                      Bertanggung jawab mengelola akun media sosial, membuat dan mempublikasikan konten promosi, berinteraksi dengan pelanggan, serta memantau perkembangan dan engagement media sosial untuk meningkatkan brand awareness dan menarik calon pelanggan.
                    </p>
                  </div>

                  {/* Crew Store */}
                  <div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-zinc-900 font-sans">
                        Crew Store – Dimsum Mentai Nakama
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-zinc-500">
                        April 2026 – Juli 2026
                      </span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 mt-1.5 text-zinc-600 text-xs">
                      <li>
                        Melakukan pengecekan dan penghitungan stok barang secara rutin, mulai dari
                        bahan essential hingga berbagai kebutuhan operasional toko.
                      </li>
                      <li>
                        Melaksanakan Daily Stock Opname (Daily SO) untuk memastikan jumlah stok aktual
                        sesuai dengan catatan persediaan.
                      </li>
                      <li>
                        Melaksanakan General Stock Opname (General SO) secara berkala untuk
                        mencocokkan stok fisik dengan data persediaan.
                      </li>
                      <li>
                        Memantau ketersediaan dan penggunaan stok untuk mendukung kelancaran
                        operasional toko.
                      </li>
                      <li>
                        Melakukan pengecekan kondisi dan kelayakan barang serta memastikan penyimpanan
                        bahan dilakukan secara teratur.
                      </li>
                      <li>
                        Membantu mengidentifikasi kebutuhan restock berdasarkan jumlah persediaan dan
                        tingkat penggunaan barang.
                      </li>
                      <li>
                        Menjaga kerapian area kerja dan penyimpanan barang agar proses pengecekan dan
                        pengelolaan stok berjalan efisien.
                      </li>
                      <li>
                        Berkoordinasi dengan tim dalam pengelolaan stok dan pelaksanaan kegiatan
                        operasional toko sesuai SOP.
                      </li>
                    </ul>
                  </div>

                  {/* Kemenag RI Intern */}
                  <div>
                    <div className="flex justify-between items-center text-xs gap-2">
                      <span className="font-bold text-zinc-900">
                        Web Developer Intern / Pengembang Website – Kementerian Agama RI
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-zinc-500 shrink-0">
                        September 2026 – Desember 2026 (4 Bulan)
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 italic mt-0.5">
                      Bayt Al-Qur’an &amp; Museum Istiqlal (BQMI) dan Lajnah Pentashihan Mushaf Al-Qur’an (LPMQ) · TMII, Jakarta
                    </p>
                    <div className="mt-1.5 space-y-2 text-zinc-600 text-xs">
                      <div>
                        <span className="font-semibold text-zinc-800 block">
                          1. Pengembangan Website Database Koleksi Museum BQMI
                        </span>
                        <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
                          <li>Merancang dan mengembangkan website untuk pengelolaan database koleksi museum Bayt Al-Qur’an &amp; Museum Istiqlal.</li>
                          <li>Membuat sistem pengelolaan data koleksi museum agar informasi koleksi dapat terdokumentasi dan dikelola secara digital.</li>
                          <li>Mengembangkan fitur pengelolaan data untuk mendukung kebutuhan administrasi dan dokumentasi koleksi museum.</li>
                        </ul>
                      </div>
                      <div>
                        <span className="font-semibold text-zinc-800 block">
                          2. Pengembangan Website Layanan Al-Qur’an Inklusif Indonesia (LPMQ)
                        </span>
                        <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
                          <li>Merancang dan mengembangkan website layanan Al-Qur’an Inklusif Indonesia untuk mendukung akses informasi pembelajaran Al-Qur’an bagi penyandang disabilitas.</li>
                          <li>Mengembangkan fitur informasi kegiatan, pelatihan, pendidikan, dan pendaftaran peserta.</li>
                          <li>Mengimplementasikan fitur pengelolaan data serta sistem pengajuan dan persetujuan kegiatan.</li>
                          <li>Memperhatikan aspek aksesibilitas website agar lebih mudah digunakan oleh berbagai kalangan.</li>
                        </ul>
                      </div>
                      <p className="text-[11px] text-zinc-500">
                        Hasil Proyek: <span className="font-semibold text-zinc-700">https://quraninklusif.lpmqkemenag.id/</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ORGANIZATIONAL EXPERIENCE */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  ORGANIZATIONAL EXPERIENCE
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <div>
                  <span className="font-bold text-zinc-900 text-xs block">
                    Pondok Pesantren Al-Quraniyyah
                  </span>
                  <ul className="list-disc pl-4 space-y-1 mt-1.5 text-zinc-600 text-xs">
                    <li>Penanggung jawab kegiatan</li>
                    <li>Mengatur jadwal dan koordinasi anggota</li>
                    <li>Mengelola administrasi internal</li>
                  </ul>
                </div>
              </div>

              {/* CERTIFICATIONS & TRAINING */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  CERTIFICATIONS & TRAINING
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <div className="space-y-3">
                  {certifications.map((cert, idx) => (
                    <div key={idx}>
                      <span className="font-bold text-zinc-900 text-xs block">
                        {cert.issuer.includes("Erlangga")
                          ? 'Participant – Edutainment Seminar "Peluang Karir dan Bisnis di Era Artificial Intelligence"'
                          : cert.title.startsWith("Short Class")
                          ? cert.title
                          : `${cert.title} – ${cert.issuer}`}
                      </span>
                      <span className="text-zinc-500 text-[10px] block font-mono mt-0.5">
                        {cert.issuer} {cert.location ? `| ${cert.location}` : ""} | {cert.date}
                      </span>
                      {cert.description && (
                        <p className="text-zinc-600 text-xs mt-1 leading-relaxed">
                          {cert.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* ADDITIONAL INFORMATION */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  ADDITIONAL INFORMATION
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <ul className="list-disc pl-4 space-y-1 text-zinc-700 text-xs">
                  <li>Bersedia bekerja shift</li>
                  <li>Siap bekerja secara individu maupun tim</li>
                  <li>Memiliki minat berkembang di bidang IT Support dan teknologi informasi</li>
                </ul>
              </div>

              {/* LANGUAGES */}
              <div>
                <h3 className="font-serif font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">
                  LANGUAGES
                </h3>
                <div className="h-[1px] bg-zinc-800/80 mb-2" />
                <ul className="list-disc pl-4 grid grid-cols-2 gap-y-1 text-zinc-700 text-xs">
                  <li>Indonesian (Native)</li>
                  <li>English (Basic)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
