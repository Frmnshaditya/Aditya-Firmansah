import type { CSSProperties } from "react";
import { profileData } from "../data";

const SERIF_FONT = "'Times New Roman', Times, Georgia, serif";

const pageStyle: CSSProperties = {
  width: "794px",
  minHeight: "1123px",
  backgroundColor: "#ffffff",
  color: "#000000",
  fontFamily: SERIF_FONT,
  padding: "56px 76px 52px 76px",
  boxSizing: "border-box",
  textAlign: "left"
};

const headingStyle: CSSProperties = {
  fontFamily: SERIF_FONT,
  fontSize: "15.5px",
  fontWeight: 700,
  textTransform: "uppercase",
  color: "#000000",
  margin: "0 0 3px 0",
  lineHeight: 1.25
};

const bodyStyle: CSSProperties = {
  fontFamily: SERIF_FONT,
  fontSize: "14px",
  color: "#000000",
  lineHeight: 1.38,
  margin: 0
};

const listStyle: CSSProperties = {
  margin: "2px 0 0 0",
  paddingLeft: "28px",
  fontFamily: SERIF_FONT,
  fontSize: "14px",
  color: "#000000",
  lineHeight: 1.38
};

const itemTitleStyle: CSSProperties = {
  fontFamily: SERIF_FONT,
  fontSize: "14px",
  fontWeight: 700,
  color: "#000000",
  lineHeight: 1.35,
  margin: 0
};

/**
 * Exact 2-page A4 visual preview matching the user's attached PDF (cvoff.pdf).
 */
export default function CvDocument() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
      {/* PAGE 1 */}
      <div
        style={{
          ...pageStyle,
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.14)",
          border: "1px solid #d4d4d8"
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            alignItems: "flex-start",
            marginBottom: "22px"
          }}
        >
          <div
            style={{
              width: "126px",
              height: "156px",
              borderRadius: "14px",
              overflow: "hidden",
              backgroundColor: "#f4f4f5",
              flexShrink: 0,
              marginTop: "6px"
            }}
          >
            <img
              src={profileData.avatar}
              alt="Aditya Firmansah"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
                display: "block"
              }}
            />
          </div>

          <div style={{ flex: 1, minWidth: 0, paddingTop: "10px" }}>
            <h1
              style={{
                fontFamily: SERIF_FONT,
                fontSize: "40px",
                fontWeight: 700,
                letterSpacing: "0.01em",
                textTransform: "uppercase",
                color: "#000000",
                margin: "0 0 8px 0",
                lineHeight: 1.05
              }}
            >
              ADITYA FIRMANSAH
            </h1>

            <div
              style={{
                height: "1px",
                backgroundColor: "#000000",
                width: "100%",
                marginBottom: "14px"
              }}
            />

            <p
              style={{
                fontFamily: SERIF_FONT,
                fontSize: "15.5px",
                fontWeight: 700,
                color: "#000000",
                margin: "0 0 12px 0",
                lineHeight: 1.25
              }}
            >
              Web Developer
            </p>

            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: "14px",
                color: "#000000",
                lineHeight: 1.45
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 46px", marginBottom: "8px" }}>
                <span>firmansyahadt384@gmail.com</span>
                <span>085285538963</span>
              </div>
              <div>Pondok Aren, Tangerang Selatan, Banten</div>
            </div>
          </div>
        </div>

        {/* PROFESSIONAL SUMMARY */}
        <div style={{ marginBottom: "6px" }}>
          <h2 style={headingStyle}>PROFESSIONAL SUMMARY</h2>
          <p style={bodyStyle}>
            Mahasiswa aktif S1 Sistem Informasi UNINDRA dengan fokus pada pengembangan frontend dan
            dasar-dasar backend. Berpengalaman magang sebagai pengembang website di Kementerian Agama RI,
            mengerjakan proyek freelance undangan digital, dan membangun aplikasi web mandiri. Mampu
            bekerja secara individu maupun tim, disiplin, dan cepat belajar.
          </p>
        </div>

        {/* EDUCATION */}
        <div style={{ marginBottom: "4px" }}>
          <h2 style={headingStyle}>EDUCATION</h2>
          <div style={bodyStyle}>
            <div>Universitas Indraprasta PGRI (UNINDRA)</div>
            <div>
              Pernah menempuh pendidikan S1 Sistem Informasi hingga semester 6 di Universitas Indraprasta
              PGRI (UNINDRA))
            </div>
            <div style={{ marginTop: "6px" }}>SMA IT Al-Quraniyyah</div>
            <div>Jurusan IPA</div>
            <div>2020 – 2023</div>
          </div>
        </div>

        {/* TECHNICAL SKILLS */}
        <div style={{ marginBottom: "4px" }}>
          <h2 style={headingStyle}>TECHNICAL SKILLS</h2>
          <ul style={listStyle}>
            <li>Frontend: HTML5, CSS3, JavaScript, React.js, Tailwind CSS</li>
            <li>Backend (dasar): Node.js, Express.js, REST API</li>
            <li>Database: SQL, MySQL, Firebase, Database Design</li>
            <li>Tools: Git, GitHub, VS Code, Figma, Microsoft Office</li>
          </ul>
        </div>

        {/* SOFT SKILLS */}
        <div style={{ marginBottom: "4px" }}>
          <h2 style={headingStyle}>SOFT SKILLS</h2>
          <ul style={listStyle}>
            <li>Komunikasi</li>
            <li>Problem Solving</li>
            <li>Kerja Tim</li>
            <li>Manajemen Waktu</li>
            <li>Ketelitian</li>
            <li>Cepat Beradaptasi</li>
          </ul>
        </div>

        {/* WORK EXPERIENCE */}
        <div>
          <h2 style={headingStyle}>WORK EXPERIENCE</h2>

          <div style={{ marginBottom: "4px" }}>
            <p style={itemTitleStyle}>1.Web Developer Intern, Kementerian Agama RI (BQMI &amp; LPMQ)</p>
            <p style={bodyStyle}>September – Desember 2026</p>
            <ul style={listStyle}>
              <li>Mengembangkan website database koleksi Museum Bayt Al-Qur&apos;an &amp; Museum Istiqlal.</li>
              <li>
                Mengembangkan website Layanan Al-Qur&apos;an Inklusif untuk penyandang disabilitas, dengan fitur
                kegiatan, pendaftaran peserta, serta pengajuan dan persetujuan kegiatan.
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: "4px" }}>
            <p style={itemTitleStyle}>2.Freelance Web Developer, Vowsss Digital Invitation</p>
            <ul style={listStyle}>
              <li>Membuat website undangan pernikahan digital yang responsif sesuai kebutuhan pelanggan.</li>
              <li>Mengelola komunikasi klien, revisi, dan proyek hingga rilis.</li>
            </ul>
          </div>

          <div style={{ marginBottom: "4px" }}>
            <p style={itemTitleStyle}>3.Crew Store, Dimsum Mentai Nakama</p>
            <p style={bodyStyle}>April – Juli 2026</p>
            <ul style={listStyle}>
              <li>Melakukan stock opname harian dan berkala serta memantau kebutuhan restock.</li>
            </ul>
          </div>

          <div>
            <p style={itemTitleStyle}>4.Runner, Chong Qing Hot Pot</p>
            <p style={bodyStyle}>2024</p>
            <ul style={listStyle}>
              <li>Mengantarkan pesanan dan mendukung operasional restoran sesuai SOP.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* PAGE 2 */}
      <div
        style={{
          ...pageStyle,
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.14)",
          border: "1px solid #d4d4d8"
        }}
      >
        {/* PROJECTS */}
        <div style={{ marginBottom: "6px" }}>
          <h2 style={headingStyle}>PROJECTS</h2>

          <div style={{ marginBottom: "4px" }}>
            <p style={itemTitleStyle}>1.Al-Qur&apos;an Inklusif, LPMQ Kementerian Agama RI (proyek magang)</p>
            <p style={bodyStyle}>quraninklusif.lpmqkemenag.id</p>
            <ul style={listStyle}>
              <li>
                Layanan informasi dan pembelajaran Al-Qur&apos;an bagi penyandang disabilitas, dengan pendaftaran
                peserta, pengajuan dan persetujuan kegiatan, serta fitur aksesibilitas.
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: "4px" }}>
            <p style={itemTitleStyle}>2.Vowsss Digital Invitation (freelance)</p>
            <p style={bodyStyle}>vowsssdigital.vowsss.com</p>
            <ul style={listStyle}>
              <li>
                Website undangan pernikahan digital yang responsif, mencakup perancangan UI/UX sesuai
                permintaan pelanggan.
              </li>
            </ul>
          </div>

          <div style={{ marginBottom: "4px" }}>
            <p style={itemTitleStyle}>3.DompetKu (React, Tailwind CSS, Firebase)</p>
            <p style={bodyStyle}>dompetku.vowsss.com</p>
            <ul style={listStyle}>
              <li>Aplikasi web untuk mencatat dan mengelompokkan pemasukan serta pengeluaran pribadi.</li>
            </ul>
          </div>

          <div>
            <p style={itemTitleStyle}>4.Stoku (React, Tailwind CSS)</p>
            <ul style={listStyle}>
              <li>Sistem inventaris dan audit fisik untuk membantu stock opname pada UMKM dan ritel.</li>
            </ul>
          </div>
        </div>

        {/* ORGANIZATIONAL EXPERIENCE */}
        <div style={{ marginBottom: "6px" }}>
          <h2 style={headingStyle}>ORGANIZATIONAL EXPERIENCE</h2>
          <p style={itemTitleStyle}>Penanggung Jawab Kegiatan, Pondok Pesantren Al-Quraniyyah</p>
          <ul style={listStyle}>
            <li>Mengatur jadwal, mengoordinasikan anggota, dan mengelola administrasi internal.</li>
          </ul>
        </div>

        {/* CERTIFICATIONS & TRAINING */}
        <div style={{ marginBottom: "6px" }}>
          <h2 style={headingStyle}>CERTIFICATIONS &amp; TRAINING</h2>
          <ol
            style={{
              margin: "2px 0 0 0",
              paddingLeft: "28px",
              fontFamily: SERIF_FONT,
              fontSize: "14px",
              color: "#000000",
              lineHeight: 1.42
            }}
          >
            <li>HR Talent Management, MySkill (Agustus 2026)</li>
            <li>Seminar AI Opportunities, Penerbit Erlangga &amp; UNINDRA (Juni 2026)</li>
            <li>9th IndonesiaNEXT Summit, Telkomsel (September 2025)</li>
            <li>Introduction to Frontend, MySkill (Maret 2023)</li>
            <li>Intro to HTML, MySkill (Februari 2023)</li>
          </ol>
        </div>

        {/* ADDITIONAL INFORMATION */}
        <div style={{ marginBottom: "6px" }}>
          <h2 style={headingStyle}>ADDITIONAL INFORMATION</h2>
          <p style={{ ...bodyStyle, fontWeight: 700 }}>
            Terbuka untuk posisi Web Developer, Frontend Developer, atau magang IT.
          </p>
        </div>

        {/* LANGUAGES */}
        <div>
          <h2 style={headingStyle}>LANGUAGES</h2>
          <p style={{ ...bodyStyle, fontWeight: 700 }}>Indonesia (Native), English (Basic)</p>
        </div>
      </div>
    </div>
  );
}
