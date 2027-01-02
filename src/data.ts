import avatarImg from "./assets/images/aditya_profile_photo_1784621765609.jpeg";
import iconAdit from "./assets/images/iconadit.jpeg";
import dompetkuImg from "./assets/images/Dompetku.png";
import stokuImg from "./assets/images/Stoku.png";

export interface Profile {
  name: string;
  brandTitle: string;
  subHeadline: string;
  creativeManifesto: string;
  titles: string[];
  bio: string;
  avatar: string;
  iconLogo: string;
  email: string;
  phone: string;
  location: string;
  education: string;
  tiktok: string;
  instagram: string;
  whatsapp: string;
}

export interface WorkExperienceGroup {
  title: string;
  points: string[];
}

export interface WorkExperience {
  role: string;
  company: string;
  organization?: string;
  location?: string;
  period: string;
  description: string[];
  groups?: WorkExperienceGroup[];
  projectLink?: { label: string; url: string };
  cvDescription?: string;
  skills: string[];
}

export interface OrgExperience {
  role: string;
  organization: string;
  period?: string;
  description: string[];
  skills: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  statusBadge?: string;
  details?: string;
  coursework?: string[];
  primaryFocus?: string[];
  supportingSkills?: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  location?: string;
  description?: string;
  link?: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface ProjectHighlight {
  title: string;
  points: string[];
}

export interface ProjectGalleryItem {
  src: string;
  caption: string;
  label?: string;
}

export interface Project {
  title: string;
  role?: string;
  organization?: string;
  location?: string;
  period?: string;
  tagline?: string;
  description: string;
  link: string;
  linkLabel?: string;
  tags: string[];
  category: string;
  badge: string;
  featured?: boolean;
  fullWidth?: boolean;
  highlights?: ProjectHighlight[];
  gallery?: ProjectGalleryItem[];
  image: string;
}

export const profileData: Profile = {
  name: "ADITYA FIRMANSAH",
  brandTitle: "ADITYA FIRMANSAH",
  subHeadline: "Mahasiswa S1 Sistem Informasi (Semester 7) di Universitas Indraprasta PGRI (UNINDRA) & Aspiring Front-End Developer.",
  creativeManifesto: "Menggabungkan perancangan sistem informasi yang terstruktur dengan pengembangan antarmuka web modern yang responsif, fungsional, dan ramah pengguna.",
  titles: [
    "S1 Sistem Informasi (Semester 7)",
    "Aspiring Front-End Developer",
    "Web Developer & UI/UX Enthusiast",
    "Digital Administration & Operations"
  ],
  bio: "Mahasiswa S1 Sistem Informasi Semester 7 di Universitas Indraprasta PGRI (UNINDRA) dengan minat dalam pengembangan web, sistem informasi, dan teknologi informasi. Memiliki pengalaman kerja operasional, kemampuan adaptasi yang baik, teliti, disiplin, dan mampu bekerja secara tim maupun mandiri.",
  avatar: avatarImg,
  iconLogo: iconAdit,
  email: "firmansyahaditya384@gmail.com",
  phone: "085285538963",
  location: "Tangerang Selatan & Jakarta, Indonesia",
  education: "Mahasiswa Aktif Semester 7, Program Studi Sistem Informasi, Universitas Indraprasta PGRI (UNINDRA)",
  tiktok: "https://www.tiktok.com/@firmansh0_?_r=1&_t=ZS-98DIvFY2crs",
  instagram: "https://www.instagram.com/adityafrmnsah_?igsh=MWZudW9mcmVuYmR0",
  whatsapp: "https://wa.me/6285285538963"
};

export const arsenalSkills = [
  { name: "FRONTEND / REACT", color: "blue", rotation: "-rotate-1" },
  { name: "TAILWIND CSS", color: "white", rotation: "rotate-2" },
  { name: "JAVASCRIPT (ES6+)", color: "black", rotation: "-rotate-2" },
  { name: "UI/UX & FIGMA", color: "blue", rotation: "rotate-1" },
  { name: "SYSTEM ANALYSIS", color: "white", rotation: "-rotate-1" },
  { name: "DATABASE MANAGEMENT", color: "black", rotation: "rotate-2" },
  { name: "DIGITAL ADMINISTRATION", color: "blue", rotation: "-rotate-2" },
  { name: "MICROSOFT OFFICE", color: "white", rotation: "rotate-1" },
  { name: "DAILY STOCK OPNAME (SO)", color: "black", rotation: "-rotate-1" },
  { name: "GENERAL STOCK OPNAME", color: "blue", rotation: "rotate-2" }
];

export const projects: Project[] = [
  {
    title: "Al-Qur’an Inklusif (LPMQ)",
    tagline: "Website layanan informasi & pembelajaran Al-Qur’an bagi penyandang disabilitas di bawah LPMQ Kementerian Agama RI.",
    description: "Merancang dan mengembangkan website layanan Al-Qur’an Inklusif Indonesia (LPMQ) Kementerian Agama RI yang mendukung aksesibilitas bagi penyandang disabilitas.",
    badge: "LPMQ • KEMENAG RI",
    category: "Web Application",
    tags: ["Web Development", "Accessibility", "LPMQ", "Kemenag RI", "Data Management"],
    link: "https://quraninklusif.lpmqkemenag.id/",
    image: "/assets/aistudio/image_7b84ec37.png",
    featured: true,
    gallery: [
      {
        src: "/assets/aistudio/image_7b84ec37.png",
        label: "Tampilan Web",
        caption: "Halaman utama Website Layanan Al-Qur’an Inklusif Indonesia (LPMQ) — Kementerian Agama RI."
      },
      {
        src: "/assets/aistudio/lpmq_dev_blurred.png",
        label: "Development",
        caption: "Proses pengembangan backend dan pratinjau tampilan responsif mobile."
      }
    ]
  },
  {
    title: "DompetKu",
    tagline: "Aplikasi web pencatatan keuangan pribadi yang rapi, modern, dan efisien.",
    description: "Aplikasi web pencatatan keuangan pribadi yang dirancang untuk membantu pengguna mengelola dan memantau kondisi finansial dengan lebih mudah, rapi, dan efisien. Memungkinkan pengguna mencatat pemasukan dan pengeluaran secara detail dengan visualisasi grafik interaktif.",
    badge: "FINANCIAL SYSTEM",
    category: "Web Application",
    tags: ["React", "Tailwind CSS", "Data Visualization", "Budget Tracking", "Cloud Run"],
    link: "https://dompetku.vowsss.com",
    image: dompetkuImg,
    featured: true,
    gallery: [
      {
        src: dompetkuImg,
        label: "Tampilan Web",
        caption: "Halaman utama aplikasi web pencatatan keuangan pribadi DompetKu."
      },
      {
        src: "/assets/aistudio/dompetku_dev_blurred.png",
        label: "Development",
        caption: "Proses pengembangan tampilan dan pratinjau halaman login mobile DompetKu."
      }
    ]
  },
  {
    title: "Stoku",
    tagline: "Sistem inventaris & audit fisik (stock opname) cerdas untuk UMKM & ritel.",
    description: "Membantu UMKM & ritel melacak stok barang masuk-keluar secara akurat, menghitung otomatis selisih audit fisik (stock opname), dan menghasilkan laporan profesional secara instan.",
    badge: "SYSTEM DASHBOARD",
    category: "System Dashboard",
    tags: ["React", "Tailwind CSS", "Inventory Management", "Stock Opname", "Audit System"],
    link: "https://untitled-855486850037.asia-southeast1.run.app/",
    image: stokuImg,
    featured: true
  },
  {
    title: "Vowsss Digital Invitation",
    role: "Freelance Web Developer",
    tagline: "Layanan pembuatan website undangan digital modern, elegan, personal, dan responsif untuk berbagai momen istimewa.",
    description: "Mengembangkan dan mengelola platform jasa undangan digital Vowsss Digital Invitation mulai dari perancangan UI/UX, pengembangan website responsif, komunikasi klien, manajemen proyek, hingga pengelolaan bisnis digital.",
    badge: "FREELANCE WEB DEV",
    category: "Freelance Web",
    tags: [
      "Website Development",
      "UI/UX Design",
      "Responsive Web Design",
      "Client Communication",
      "Project Management",
      "Digital Business Management"
    ],
    link: "https://vowsssdigital.vowsss.com",
    image: "/assets/aistudio/image_7eba9ae9.png",
    featured: true,
    gallery: [
      {
        src: "/assets/aistudio/image_7eba9ae9.png",
        label: "Tampilan Web",
        caption: "Halaman utama website Vowsss Digital Invitation (vowsssdigital.vowsss.com)."
      },
      {
        src: "/assets/aistudio/vowsss_dev_blurred.png",
        label: "Development",
        caption: "Proses pengembangan tampilan dan pratinjau responsif mobile Vowsss Digital Invitation."
      }
    ]
  }
];

export const workExperiences: WorkExperience[] = [
  {
    role: "Web Developer Intern / Pengembang Website",
    company: "Kementerian Agama Republik Indonesia (Kemenag RI)",
    organization: "Bayt Al-Qur’an & Museum Istiqlal (BQMI) dan Lajnah Pentashihan Mushaf Al-Qur’an (LPMQ)",
    location: "TMII, Jakarta",
    period: "September 2026 – Desember 2026 (4 Bulan)",
    description: [],
    groups: [
      {
        title: "Pengembangan Website Database Koleksi Museum BQMI",
        points: [
          "Merancang dan mengembangkan website untuk pengelolaan database koleksi museum Bayt Al-Qur’an & Museum Istiqlal.",
          "Membuat sistem pengelolaan data koleksi museum agar informasi koleksi dapat terdokumentasi dan dikelola secara digital.",
          "Mengembangkan fitur pengelolaan data untuk mendukung kebutuhan administrasi dan dokumentasi koleksi museum."
        ]
      },
      {
        title: "Pengembangan Website Layanan Al-Qur’an Inklusif Indonesia (LPMQ)",
        points: [
          "Merancang dan mengembangkan website layanan Al-Qur’an Inklusif Indonesia untuk mendukung akses informasi pembelajaran Al-Qur’an bagi penyandang disabilitas.",
          "Mengembangkan fitur informasi kegiatan, pelatihan, pendidikan, dan pendaftaran peserta.",
          "Mengimplementasikan fitur pengelolaan data serta sistem pengajuan dan persetujuan kegiatan.",
          "Memperhatikan aspek aksesibilitas website agar lebih mudah digunakan oleh berbagai kalangan."
        ]
      }
    ],
    projectLink: {
      label: "Website Layanan Al-Qur’an Inklusif Indonesia",
      url: "https://quraninklusif.lpmqkemenag.id/"
    },
    skills: ["Web Development", "Database System", "Accessibility", "BQMI", "LPMQ", "Data Management"]
  },
  {
    role: "Crew Store",
    company: "Dimsum Mentai Nakama",
    period: "April 2026 – Juli 2026",
    description: [
      "Melakukan pengecekan dan penghitungan stok barang secara rutin, mulai dari bahan essential hingga berbagai kebutuhan operasional toko.",
      "Melaksanakan Daily Stock Opname (Daily SO) untuk memastikan jumlah stok aktual sesuai dengan catatan persediaan.",
      "Melaksanakan General Stock Opname (General SO) secara berkala untuk mencocokkan stok fisik dengan data persediaan.",
      "Memantau ketersediaan dan penggunaan stok untuk mendukung kelancaran operasional toko.",
      "Melakukan pengecekan kondisi dan kelayakan barang serta memastikan penyimpanan bahan dilakukan secara teratur.",
      "Membantu mengidentifikasi kebutuhan restock berdasarkan jumlah persediaan dan tingkat penggunaan barang.",
      "Menjaga kerapian area kerja dan penyimpanan barang agar proses pengecekan dan pengelolaan stok berjalan efisien.",
      "Berkoordinasi dengan tim dalam pengelolaan stok dan pelaksanaan kegiatan operasional toko sesuai SOP."
    ],
    skills: ["Stock Opname", "Inventory", "Stock Management", "Data Checking", "Restock", "SOP", "Teamwork"]
  },
  {
    role: "Admin Media Sosial",
    company: "Nafa Laundry",
    period: "Februari 2025 – Agustus 2025 (7 Bulan)",
    description: [
      "Mengelola dan memperbarui konten media sosial perusahaan.",
      "Membuat dan mengunggah konten promosi untuk menarik pelanggan.",
      "Menangani pesan (DM) dan pertanyaan pelanggan melalui media sosial.",
      "Membuat caption dan menyusun jadwal posting konten.",
      "Memantau interaksi serta respons audiens terhadap konten.",
      "Membantu meningkatkan jangkauan dan engagement akun media sosial."
    ],
    cvDescription:
      "Bertanggung jawab mengelola akun media sosial, membuat dan mempublikasikan konten promosi, berinteraksi dengan pelanggan, serta memantau perkembangan dan engagement media sosial untuk meningkatkan brand awareness dan menarik calon pelanggan.",
    skills: ["Social Media Management", "Content Creation", "Copywriting", "Customer Service", "Engagement Analytics", "Brand Awareness"]
  },
  {
    role: "Runner",
    company: "Chong Qing Hot Pot",
    period: "2024",
    description: [
      "Membantu kelancaran operasional restoran dalam mendukung kebutuhan pelayanan pelanggan.",
      "Mengantarkan makanan dan minuman dari area dapur ke meja pelanggan secara cepat dan tepat.",
      "Membantu memastikan area kerja dan pelayanan tetap rapi, bersih, dan terorganisir.",
      "Berkoordinasi dengan tim untuk memastikan pesanan pelanggan dapat disajikan sesuai prosedur yang berlaku.",
      "Bekerja secara cepat, disiplin, dan bertanggung jawab dalam lingkungan kerja yang dinamis.",
      "Mengikuti SOP perusahaan dalam menjalankan tugas dan menjaga kualitas pelayanan.",
      "Bekerja sama dengan anggota tim untuk mendukung kelancaran operasional restoran dan memberikan pelayanan yang baik kepada pelanggan."
    ],
    skills: ["Customer Service", "Teamwork", "Communication", "SOP", "Restaurant Operations"]
  }
];

export const orgExperiences: OrgExperience[] = [
  {
    role: "Penanggung Jawab Kegiatan",
    organization: "Pondok Pesantren Al-Quraniyyah",
    description: [
      "Bertanggung jawab dalam membantu perencanaan dan pelaksanaan kegiatan.",
      "Mengatur jadwal kegiatan serta melakukan koordinasi dengan anggota tim.",
      "Mengelola administrasi internal untuk mendukung kelancaran kegiatan.",
      "Berkoordinasi dengan anggota dalam pembagian tugas dan pelaksanaan kegiatan.",
      "Menjalankan tanggung jawab secara disiplin dan memastikan kegiatan berjalan sesuai rencana."
    ],
    skills: ["Leadership", "Coordination", "Administration", "Teamwork", "Responsibility"]
  }
];

export const educationList: Education[] = [
  {
    school: "Universitas Indraprasta PGRI (UNINDRA)",
    degree: "Program Studi Sistem Informasi — S1",
    period: "Semester 7 · Sedang Menempuh Pendidikan",
    statusBadge: "S1 Sistem Informasi · Semester 7 · Active Student",
    details: "Berfokus pada analisis, perancangan, pengembangan, dan penerapan sistem informasi untuk mendukung kebutuhan bisnis dan organisasi. Mempelajari rekayasa perangkat lunak, pengembangan aplikasi berbasis web, pemrograman, manajemen database, analisis proses bisnis, administrasi jaringan, serta sistem informasi manajemen.",
    coursework: [
      "System Analysis & Design",
      "Software Engineering",
      "Web Development",
      "Programming",
      "Database Management",
      "Business Process Analysis",
      "Information Systems Management",
      "Network Administration"
    ],
    primaryFocus: [
      "Web Development",
      "Front-End Development",
      "Information Systems"
    ],
    supportingSkills: [
      "UI Development",
      "Database Management",
      "System Analysis",
      "Problem Solving"
    ]
  },
  {
    school: "SMA IT Al-Quraniyyah",
    degree: "Jurusan IPA",
    period: "2020 – 2023",
    statusBadge: "Lulusan IPA",
    details: "Fokus pada ilmu pengetahuan alam, matematika, dan dasar teknologi informasi."
  }
];

export const skillsData = {
  technical: [
    "JavaScript",
    "React.js",
    "Tailwind CSS",
    "HTML5 & CSS3",
    "Figma & UI Design",
    "Microsoft Office",
    "Digital Administration",
    "Database Management",
    "Internet & Email",
    "Data Entry",
    "Stock Management",
    "Stock Opname",
    "Daily Stock Opname (Daily SO)",
    "General Stock Opname (General SO)"
  ],
  soft: [
    "Communication",
    "Customer Service",
    "Teamwork",
    "Discipline",
    "Time Management",
    "Responsibility",
    "Attention to Detail",
    "SOP Compliance",
    "Fast Learning",
    "Adaptability"
  ]
};

export const certifications: Certification[] = [
  {
    title: "Participant",
    issuer: "Penerbit Erlangga bekerja sama dengan Program Studi Teknik Informatika dan Program Studi Sistem Informasi Universitas Indraprasta PGRI",
    date: "30 Juni 2026",
    location: "Balai Komando Cijantung",
    description: "Berpartisipasi dalam Edutainment Seminar yang membahas peluang karir dan bisnis di era Artificial Intelligence (AI), sebagai bagian dari kegiatan pengembangan wawasan dan pemahaman mengenai perkembangan teknologi serta peluang profesional di era digital.",
    link: "https://drive.google.com/file/d/1Dfv0w2UP4I8bB7i6rzlum7kgjLAQ06BS/view?usp=drivesdk"
  },
  {
    title: "Participant",
    issuer: "9th IndonesiaNEXT Summit (Telkomsel)",
    date: "18 September 2025",
    location: "Jakarta",
    description: "Program pengembangan talenta digital dengan tema: AI Sharpening Youths.",
    link: "https://drive.google.com/file/d/1LpNbm89HZOijofQju29OjvEAcjwwFiFA/view?usp=drivesdk"
  },
  {
    title: "Short Class — HR Talent Management",
    issuer: "MySkill",
    date: "3 Agustus 2026",
    description: "Mengikuti short class HR Talent Management pada bidang Human Resource yang membahas dasar pengelolaan dan pengembangan talenta dalam organisasi sebagai bagian dari manajemen sumber daya manusia.",
    link: "https://drive.google.com/file/d/1xve8-N_5oHYiBRw3Ig3fq3f1AWGMQisg/view?usp=drivesdk"
  },
  {
    title: "Short Class — Introduction to Frontend",
    issuer: "MySkill",
    date: "18 Maret 2023",
    description: "Mengikuti short class Introduction to Frontend dalam bidang Software Engineering yang memberikan pemahaman dasar mengenai pengembangan antarmuka website (frontend), struktur halaman, serta konsep dasar yang digunakan dalam membangun tampilan aplikasi web.",
    link: "https://drive.google.com/file/d/1spm_ZPdq0cBq94cXP_wfC1zJjonKZmUq/view?usp=drivesdk"
  },
  {
    title: "Short Class — Intro to HTML",
    issuer: "MySkill",
    date: "11 Februari 2023",
    description: "Mengikuti short class Intro to HTML yang membahas dasar-dasar HTML sebagai fondasi dalam pengembangan website, termasuk pemahaman struktur dokumen HTML dan penggunaan elemen HTML untuk membangun halaman web.",
    link: "https://drive.google.com/file/d/1aYMfEOQsw9s_QBjqWt3T8Okkygm8_-b-/view?usp=drivesdk"
  }
];

export const languages: Language[] = [
  { name: "Bahasa Indonesia", level: "Native" },
  { name: "Bahasa Inggris", level: "Basic" }
];

export const additionalInfo: string[] = [
  "Bersedia bekerja shift",
  "Siap bekerja secara individu maupun dalam tim",
  "Memiliki minat berkembang di bidang IT Support dan Teknologi Informasi",
  "Mampu beradaptasi dengan lingkungan kerja baru",
  "Memiliki semangat belajar yang tinggi"
];
