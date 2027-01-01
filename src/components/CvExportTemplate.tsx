import React from "react";
import { profileData, certifications } from "../data";

export default function CvExportTemplate() {
  return (
    <div
      id="hidden-cv-export-container"
      aria-hidden="true"
      style={{
        position: "fixed",
        left: "-9999px",
        top: 0,
        width: "794px", // standard 96 DPI A4 width in pixels
        zIndex: -9999,
        pointerEvents: "none",
        opacity: 1, // Must be 1 so html2canvas can capture correctly
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* ========================================================
          PAGE 1 (A4: 794px x 1123px)
          ======================================================== */}
      <div
        className="cv-pdf-page"
        style={{
          width: "794px",
          height: "1123px",
          backgroundColor: "#ffffff",
          color: "#18181b",
          padding: "44px 50px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <div>
          {/* HEADER */}
          <div
            style={{
              display: "flex",
              gap: "24px",
              alignItems: "center",
              borderBottom: "2px solid #18181b",
              paddingBottom: "18px",
              marginBottom: "20px",
            }}
          >
            {/* Profile Avatar */}
            <div
              style={{
                width: "92px",
                height: "120px",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid #e4e4e7",
                backgroundColor: "#f4f4f5",
                flexShrink: 0,
              }}
            >
              <img
                src={profileData.avatar}
                alt={profileData.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {/* Name & Contact Details */}
            <div style={{ flex: 1 }}>
              <h1
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "26px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "#09090b",
                  margin: "0 0 6px 0",
                  lineHeight: 1.1,
                }}
              >
                {profileData.name}
              </h1>

              <div style={{ height: "1px", backgroundColor: "#a1a1aa", margin: "8px 0" }} />

              <div
                style={{
                  fontSize: "11.5px",
                  color: "#3f3f46",
                  lineHeight: 1.5,
                  fontWeight: 500,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", maxWidth: "420px" }}>
                  <span>{profileData.email}</span>
                  <span style={{ fontFamily: "monospace", fontWeight: 600 }}>0852-8553-8963</span>
                </div>
                <div>Pondok Aren, Tangerang Selatan, Banten</div>
              </div>
            </div>
          </div>

          {/* SECTION: PROFESSIONAL SUMMARY */}
          <div style={{ marginBottom: "18px" }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#18181b",
                margin: "0 0 4px 0",
              }}
            >
              PROFESSIONAL SUMMARY
            </h3>
            <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
            <p
              style={{
                fontSize: "11px",
                lineHeight: 1.55,
                color: "#3f3f46",
                margin: 0,
                textAlign: "justify",
              }}
            >
              {profileData.bio}
            </p>
          </div>

          {/* SECTION: EDUCATION */}
          <div style={{ marginBottom: "18px" }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#18181b",
                margin: "0 0 4px 0",
              }}
            >
              EDUCATION
            </h3>
            <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div>
                <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#18181b", display: "block" }}>
                  Universitas Indraprasta PGRI (UNINDRA)
                </span>
                <span style={{ fontSize: "11px", color: "#52525b", display: "block", marginTop: "2px" }}>
                  Program Studi Sistem Informasi (S1) · Semester 7 (Aktif)
                </span>
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#18181b" }}>
                    SMA IT Al-Quraniyyah
                  </span>
                  <span style={{ fontSize: "10.5px", fontFamily: "monospace", color: "#71717a", fontWeight: 600 }}>
                    2020 – 2023
                  </span>
                </div>
                <span style={{ fontSize: "11px", color: "#52525b", display: "block", marginTop: "2px" }}>
                  Jurusan IPA
                </span>
              </div>
            </div>
          </div>

          {/* SECTION: SKILLS (2 Columns: Soft Skills & Additional Skills) */}
          <div style={{ marginBottom: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              {/* Soft Skills */}
              <div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#18181b",
                    margin: "0 0 4px 0",
                  }}
                >
                  SOFT SKILLS
                </h3>
                <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "16px",
                    fontSize: "10.5px",
                    color: "#3f3f46",
                    lineHeight: 1.5,
                  }}
                >
                  <li>Komunikasi & Pelayanan pelanggan</li>
                  <li>Kerja tim & Kolaborasi</li>
                  <li>Disiplin & tepat waktu</li>
                  <li>Tanggung jawab kerja</li>
                  <li>Mampu mengikuti SOP</li>
                  <li>Cepat belajar dan beradaptasi</li>
                </ul>
              </div>

              {/* Additional Skills */}
              <div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#18181b",
                    margin: "0 0 4px 0",
                  }}
                >
                  ADDITIONAL SKILLS
                </h3>
                <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "16px",
                    fontSize: "10.5px",
                    color: "#3f3f46",
                    lineHeight: 1.5,
                  }}
                >
                  <li>Microsoft Office (Word, Excel, PPT)</li>
                  <li>Pengoperasian Komputer & Troubleshooting</li>
                  <li>Pengoperasian Figma</li>
                  <li>Administrasi Digital & Input Data</li>
                  <li>Penggunaan Internet dan Email</li>
                </ul>
              </div>
            </div>
          </div>

          {/* SECTION: WORK EXPERIENCE */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#18181b",
                margin: "0 0 4px 0",
              }}
            >
              WORK EXPERIENCE
            </h3>
            <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
            
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {/* Job 1 */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#18181b" }}>
                    Runner – Chong Qing Hot Pot
                  </span>
                  <span style={{ fontSize: "10.5px", fontFamily: "monospace", color: "#71717a", fontWeight: 600 }}>
                    2024
                  </span>
                </div>
                <ul
                  style={{
                    margin: "4px 0 0 0",
                    paddingLeft: "16px",
                    fontSize: "10.5px",
                    color: "#3f3f46",
                    lineHeight: 1.45,
                  }}
                >
                  <li>Membantu operasional harian restoran dengan standar kebersihan dan kecepatan kerja tinggi.</li>
                  <li>Bekerja cepat, rapi, dan konsisten mengikuti SOP yang ditetapkan.</li>
                  <li>Menjaga kedisiplinan waktu dan tanggung jawab kerja dalam lingkungan pelayanan yang dinamis.</li>
                </ul>
              </div>

              {/* Job 2 */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#18181b" }}>
                    Admin Media Sosial – Nafa Laundry
                  </span>
                  <span style={{ fontSize: "10.5px", fontFamily: "monospace", color: "#71717a", fontWeight: 600 }}>
                    Februari 2025 – Agustus 2025 (7 Bulan)
                  </span>
                </div>
                <p
                  style={{
                    margin: "4px 0 0 0",
                    fontSize: "10.5px",
                    color: "#3f3f46",
                    lineHeight: 1.45,
                    textAlign: "justify",
                  }}
                >
                  Bertanggung jawab mengelola akun media sosial, membuat dan mempublikasikan konten promosi, berinteraksi dengan pelanggan, serta memantau perkembangan dan engagement media sosial untuk meningkatkan brand awareness dan menarik calon pelanggan.
                </p>
              </div>

              {/* Job 3 */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#18181b" }}>
                    Crew Store – Dimsum Mentai Nakama
                  </span>
                  <span style={{ fontSize: "10.5px", fontFamily: "monospace", color: "#71717a", fontWeight: 600 }}>
                    April 2026 – Juli 2026
                  </span>
                </div>
                <ul
                  style={{
                    margin: "4px 0 0 0",
                    paddingLeft: "16px",
                    fontSize: "10.5px",
                    color: "#3f3f46",
                    lineHeight: 1.45,
                  }}
                >
                  <li>Melakukan pengecekan dan penghitungan stok barang secara rutin, mulai dari bahan essential hingga kebutuhan operasional.</li>
                  <li>Melaksanakan Daily Stock Opname (Daily SO) & General Stock Opname (General SO) berkala untuk memastikan data persediaan akurat.</li>
                  <li>Memantau ketersediaan stok, mengidentifikasi kebutuhan restock, dan menjaga kerapian area penyimpanan agar operasional efisien.</li>
                </ul>
              </div>

              {/* Job 4 */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#18181b" }}>
                    Web Developer Intern – Kementerian Agama RI (BQMI &amp; LPMQ)
                  </span>
                  <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#71717a", fontWeight: 600 }}>
                    Sep 2026 – Des 2026 (4 Bulan)
                  </span>
                </div>
                <span style={{ fontSize: "10px", color: "#71717a", fontStyle: "italic", display: "block", marginTop: "1px" }}>
                  TMII, Jakarta · quraninklusif.lpmqkemenag.id
                </span>
                <ul
                  style={{
                    margin: "3px 0 0 0",
                    paddingLeft: "16px",
                    fontSize: "10px",
                    color: "#3f3f46",
                    lineHeight: 1.4,
                  }}
                >
                  <li>Merancang dan mengembangkan website database koleksi museum Bayt Al-Qur’an &amp; Museum Istiqlal (BQMI) untuk dokumentasi dan pengelolaan data digital.</li>
                  <li>Merancang dan mengembangkan website Layanan Al-Qur’an Inklusif Indonesia (LPMQ) dengan fitur kegiatan, pelatihan, pendidikan, pendaftaran, pengajuan &amp; persetujuan kegiatan, serta aksesibilitas bagi penyandang disabilitas.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Page 1 */}
        <div
          style={{
            borderTop: "1px solid #e4e4e7",
            paddingTop: "8px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "9.5px",
            fontFamily: "monospace",
            color: "#a1a1aa",
          }}
        >
          <span>Aditya Firmansah — Curriculum Vitae</span>
          <span>Halaman 1 dari 2</span>
        </div>
      </div>

      {/* ========================================================
          PAGE 2 (A4: 794px x 1123px)
          ======================================================== */}
      <div
        className="cv-pdf-page"
        style={{
          width: "794px",
          height: "1123px",
          backgroundColor: "#ffffff",
          color: "#18181b",
          padding: "44px 50px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <div>
          {/* Top Mini Header on Page 2 */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "2px solid #18181b",
              paddingBottom: "12px",
              marginBottom: "20px",
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "16px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  color: "#09090b",
                  letterSpacing: "0.04em",
                }}
              >
                {profileData.name}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  color: "#71717a",
                  marginLeft: "12px",
                }}
              >
                Curriculum Vitae
              </span>
            </div>
            <span style={{ fontSize: "10.5px", fontFamily: "monospace", color: "#52525b" }}>
              {profileData.email} | 0852-8553-8963
            </span>
          </div>

          {/* SECTION: ORGANIZATIONAL EXPERIENCE */}
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#18181b",
                margin: "0 0 4px 0",
              }}
            >
              ORGANIZATIONAL EXPERIENCE
            </h3>
            <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
            <div>
              <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#18181b", display: "block" }}>
                Pondok Pesantren Al-Quraniyyah
              </span>
              <ul
                style={{
                  margin: "4px 0 0 0",
                  paddingLeft: "16px",
                  fontSize: "10.5px",
                  color: "#3f3f46",
                  lineHeight: 1.5,
                }}
              >
                <li>Penanggung jawab kegiatan internal dan koordinasi agenda harian santri.</li>
                <li>Mengatur jadwal kerja, pembagian tugas kelompok, dan koordinasi antar anggota.</li>
                <li>Mengelola administrasi dokumen internal, pencatatan logistik, dan pelaporan kegiatan.</li>
              </ul>
            </div>
          </div>

          {/* SECTION: CERTIFICATIONS & TRAINING */}
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#18181b",
                margin: "0 0 4px 0",
              }}
            >
              CERTIFICATIONS & TRAINING
            </h3>
            <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
            
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {certifications.map((cert, idx) => (
                <div key={idx}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#18181b" }}>
                      {cert.issuer.includes("Erlangga")
                        ? 'Seminar "Peluang Karir dan Bisnis di Era Artificial Intelligence"'
                        : cert.title.startsWith("Short Class")
                        ? cert.title
                        : `${cert.title} – ${cert.issuer}`}
                    </span>
                    <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#71717a", fontWeight: 600 }}>
                      {cert.date}
                    </span>
                  </div>
                  <span style={{ fontSize: "10px", color: "#71717a", display: "block", fontStyle: "italic", marginTop: "1px" }}>
                    {cert.issuer} {cert.location ? `| ${cert.location}` : ""}
                  </span>
                  {cert.description && (
                    <p style={{ fontSize: "10.5px", color: "#3f3f46", margin: "2px 0 0 0", lineHeight: 1.45 }}>
                      {cert.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SECTION: ADDITIONAL INFORMATION */}
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#18181b",
                margin: "0 0 4px 0",
              }}
            >
              ADDITIONAL INFORMATION
            </h3>
            <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
            <ul
              style={{
                margin: 0,
                paddingLeft: "16px",
                fontSize: "10.5px",
                color: "#3f3f46",
                lineHeight: 1.5,
              }}
            >
              <li>Bersedia bekerja sistem shift maupun jam kerja standar.</li>
              <li>Siap bekerja secara individu maupun berkolaborasi dalam tim.</li>
              <li>Memiliki motivasi dan minat tinggi berkembang di bidang IT Support, Administrasi, dan Teknologi Informasi.</li>
            </ul>
          </div>

          {/* SECTION: LANGUAGES */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#18181b",
                margin: "0 0 4px 0",
              }}
            >
              LANGUAGES
            </h3>
            <div style={{ height: "1px", backgroundColor: "#27272a", marginBottom: "8px" }} />
            <ul
              style={{
                margin: 0,
                paddingLeft: "16px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4px",
                fontSize: "10.5px",
                color: "#3f3f46",
              }}
            >
              <li>Indonesian (Native)</li>
              <li>English (Basic)</li>
            </ul>
          </div>
        </div>

        {/* Footer Page 2 */}
        <div
          style={{
            borderTop: "1px solid #e4e4e7",
            paddingTop: "8px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "9.5px",
            fontFamily: "monospace",
            color: "#a1a1aa",
          }}
        >
          <span>Aditya Firmansah — Curriculum Vitae</span>
          <span>Halaman 2 dari 2</span>
        </div>
      </div>
    </div>
  );
}
