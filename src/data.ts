import avatarImg from "./assets/images/aditya_profile_photo_1784621765609.jpeg";
import iconAdit from "./assets/images/iconadit.jpeg";
import dompetkuImg from "./assets/images/Dompetku.png";
import stokuImg from "./assets/images/Stoku.png";

export interface Profile {
  name: string;
  brandTitle: string;
  roleHeadline: string;
  subHeadline: string;
  creativeManifesto: string;
  focusAreas: string[];
  heroTags: string[];
  titles: string[];
  bio: string;
  avatar: string;
  iconLogo: string;
  email: string;
  phone: string;
  location: string;
  cvLocation?: string;
  education: string;
  tiktok: string;
  instagram: string;
  whatsapp: string;
  linkedin?: string;
  github?: string;
}

export interface TechStackGroup {
  number: string;
  title: string;
  tag?: string;
  description: string;
  items: string[];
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
  type?: string;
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
  number: string;
  title: string;
  role?: string;
  organization?: string;
  location?: string;
  period?: string;
  tagline?: string;
  description: string;
  contributionsTitle?: string;
  contributions?: string[];
  link: string;
  linkLabel?: string;
  github?: string;
  tags: string[];
  category: "Professional Project" | "Personal Project" | "Freelance";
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
  roleHeadline: "WEB DEVELOPER",
  subHeadline: "Frontend Development • Backend Fundamentals • Information Systems",
  creativeManifesto:
    "Mengembangkan website dan sistem informasi yang fungsional, responsif, dan berorientasi pada kebutuhan pengguna.",
  focusAreas: [
    "Web Development",
    "Information Systems",
    "Frontend & Backend Fundamentals"
  ],
  heroTags: ["React.js", "JavaScript", "Tailwind CSS", "Database"],
  titles: [
    "Web Developer",
    "Frontend Development",
    "Backend Fundamentals",
    "Information Systems"
  ],
  bio: "Mahasiswa aktif S1 Sistem Informasi di Universitas Indraprasta PGRI (UNINDRA) dengan fokus pada pengembangan website (Frontend & Backend Fundamentals) dan sistem informasi. Memiliki pengalaman magang pengembangan website di Kementerian Agama RI (BQMI & LPMQ), layanan freelance pembuatan undangan digital, serta membangun aplikasi web mandiri yang terstruktur dan responsif.",
  avatar: avatarImg,
  iconLogo: iconAdit,
  email: "firmansyahaditya384@gmail.com",
  phone: "085285538963",
  location: "Tangerang Selatan & Jakarta, Indonesia",
  cvLocation: "Pondok Aren, Tangerang Selatan, Banten",
  education:
    "Mahasiswa Aktif Semester 7, Program Studi Sistem Informasi, Universitas Indraprasta PGRI (UNINDRA)",
  tiktok: "https://www.tiktok.com/@firmansh0_?_r=1&_t=ZS-98DIvFY2crs",
  instagram: "https://www.instagram.com/adityafrmnsah_?igsh=MWZudW9mcmVuYmR0",
  whatsapp: "https://wa.me/6285285538963"
};

export const techStackGroups: TechStackGroup[] = [
  {
    number: "01",
    title: "Frontend Development",
    tag: "Main Focus",
    description: "Membangun antarmuka web modern, responsif, dan ramah pengguna.",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"]
  },
  {
    number: "02",
    title: "Backend Development",
    tag: "Fundamentals",
    description: "Implementasi dasar server, routing, dan integrasi API pada proyek web.",
    items: ["Node.js", "Express.js", "REST API"]
  },
  {
    number: "03",
    title: "Database Management",
    description: "Pengelolaan dan perancangan struktur data aplikasi serta sistem informasi.",
    items: ["MySQL", "Firebase", "Database Design"]
  },
  {
    number: "04",
    title: "Design & Development Tools",
    description: "Alat pendukung desain antarmuka, pengembangan, dan manajemen kode.",
    items: ["Figma", "Git", "GitHub", "VS Code"]
  }
];

export const projects: Project[] = [
  {
    number: "01",
    title: "Al-Qur’an Inklusif",
    organization: "LPMQ, Kementerian Agama RI",
    location: "TMII, Jakarta",
    tagline:
      "Website layanan informasi dan pembelajaran Al-Qur’an bagi penyandang disabilitas yang dikembangkan untuk mendukung akses informasi, kegiatan, pelatihan, dan pendidikan.",
    description:
      "Website layanan informasi dan pembelajaran Al-Qur’an bagi penyandang disabilitas yang dikembangkan untuk mendukung akses informasi, kegiatan, pelatihan, dan pendidikan.",
    contributionsTitle: "Kontribusi",
    contributions: [
      "Pengembangan fitur informasi kegiatan dan pendidikan.",
      "Implementasi sistem pendaftaran peserta.",
      "Pengembangan sistem pengajuan dan persetujuan kegiatan.",
      "Implementasi aksesibilitas website."
    ],
    badge: "PROFESSIONAL PROJECT",
    category: "Professional Project",
    tags: ["Web Development", "Database", "Accessibility"],
    link: "https://quraninklusif.lpmqkemenag.id/",
    linkLabel: "quraninklusif.lpmqkemenag.id",
    image: "/assets/aistudio/image_7b84ec37.png",
    featured: true,
    gallery: [
      {
        src: "/assets/aistudio/image_7b84ec37.png",
        label: "Tampilan Web",
        caption:
          "Halaman utama Website Layanan Al-Qur’an Inklusif Indonesia (LPMQ) — Kementerian Agama RI."
      },
      {
        src: "/assets/aistudio/lpmq_dev_blurred.png",
        label: "Development",
        caption:
          "Proses pengembangan backend dan pratinjau tampilan responsif mobile."
      }
    ]
  },
  {
    number: "02",
    title: "DompetKu",
    tagline:
      "Aplikasi pengelolaan keuangan pribadi berbasis web untuk mencatat pemasukan dan pengeluaran berdasarkan kategori, sumber, nominal, dan tujuan transaksi.",
    description:
      "Aplikasi pengelolaan keuangan pribadi berbasis web untuk mencatat pemasukan dan pengeluaran berdasarkan kategori, sumber, nominal, dan tujuan transaksi.",
    contributionsTitle: "Fokus Pengembangan",
    contributions: [
      "Pencatatan transaksi keuangan.",
      "Pengelompokan pemasukan dan pengeluaran.",
      "Pengelolaan data keuangan.",
      "Antarmuka yang responsif dan mudah digunakan."
    ],
    badge: "PERSONAL PROJECT",
    category: "Personal Project",
    tags: ["React", "Tailwind CSS", "Firebase"],
    link: "https://dompetku.vowsss.com",
    linkLabel: "dompetku.vowsss.com",
    image: dompetkuImg,
    featured: true,
    gallery: [
      {
        src: dompetkuImg,
        label: "Tampilan Web",
        caption:
          "Halaman utama aplikasi web pencatatan keuangan pribadi DompetKu."
      },
      {
        src: "/assets/aistudio/dompetku_dev_blurred.png",
        label: "Development",
        caption:
          "Proses pengembangan tampilan dan pratinjau halaman login mobile DompetKu."
      }
    ]
  },
  {
    number: "03",
    title: "Stoku",
    tagline:
      "Sistem inventaris dan audit fisik yang dirancang untuk membantu pengelolaan persediaan barang serta proses stock opname pada UMKM dan bisnis ritel.",
    description:
      "Sistem inventaris dan audit fisik yang dirancang untuk membantu pengelolaan persediaan barang serta proses stock opname pada UMKM dan bisnis ritel.",
    contributionsTitle: "Fokus Pengembangan",
    contributions: [
      "Pengelolaan data inventaris.",
      "Pencatatan stok barang.",
      "Pemantauan persediaan.",
      "Dukungan proses audit dan stock opname."
    ],
    badge: "PERSONAL PROJECT",
    category: "Personal Project",
    tags: ["React", "Tailwind CSS", "Inventory Management"],
    link: "https://untitled-855486850037.asia-southeast1.run.app/",
    image: stokuImg,
    featured: true
  },
  {
    number: "04",
    title: "Vowsss Digital Invitation",
    role: "Freelance Web Developer",
    tagline:
      "Layanan freelance pembuatan website undangan pernikahan digital dengan desain modern, elegan, personal, dan responsif sesuai kebutuhan pelanggan.",
    description:
      "Layanan freelance pembuatan website undangan pernikahan digital dengan desain modern, elegan, personal, dan responsif sesuai kebutuhan pelanggan.",
    contributionsTitle: "Kontribusi",
    contributions: [
      "Pengembangan website undangan digital.",
      "Perancangan UI/UX.",
      "Penyesuaian desain sesuai permintaan pelanggan.",
      "Pengelolaan komunikasi dan kebutuhan proyek."
    ],
    badge: "FREELANCE",
    category: "Freelance",
    tags: ["Website Development", "UI/UX", "Responsive Design"],
    link: "https://vowsssdigital.vowsss.com",
    linkLabel: "vowsssdigital.vowsss.com",
    image: "/assets/aistudio/image_7eba9ae9.png",
    featured: true,
    gallery: [
      {
        src: "/assets/aistudio/image_7eba9ae9.png",
        label: "Tampilan Web",
        caption:
          "Halaman utama website Vowsss Digital Invitation (vowsssdigital.vowsss.com)."
      },
      {
        src: "/assets/aistudio/vowsss_dev_blurred.png",
        label: "Development",
        caption:
          "Proses pengembangan tampilan dan pratinjau responsif mobile Vowsss Digital Invitation."
      }
    ]
  }
];

export const workExperiences: WorkExperience[] = [
  {
    role: "Web Developer Intern / Pengembang Website",
    company: "Kementerian Agama Republik Indonesia (Kemenag RI)",
    organization:
      "Bayt Al-Qur’an & Museum Istiqlal (BQMI) dan Lajnah Pentashihan Mushaf Al-Qur’an (LPMQ)",
    location: "TMII, Jakarta",
    period: "September 2026 – Desember 2026 (4 Bulan)",
    type: "Internship",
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
    skills: ["Web Development", "Database System", "Accessibility", "BQMI", "LPMQ"]
  },
  {
    role: "Freelance Web Developer",
    company: "Vowsss Digital Invitation",
    period: "Freelance Service",
    type: "Freelance",
    description: [
      "Mengembangkan website undangan pernikahan digital dengan desain modern, elegan, personal, dan responsif.",
      "Merancang antarmuka UI/UX serta menyesuaikan fitur dan tampilan sesuai permintaan pelanggan.",
      "Mengelola komunikasi klien, alur revisi, dan kebutuhan proyek dari perencanaan hingga rilis.",
      "Mengelola operasional layanan digital secara mandiri dan terstruktur."
    ],
    projectLink: {
      label: "Vowsss Digital Invitation",
      url: "https://vowsssdigital.vowsss.com"
    },
    skills: [
      "Website Development",
      "UI/UX Design",
      "Responsive Web Design",
      "Client Communication",
      "Project Management",
      "Digital Business Management"
    ]
  },
  {
    role: "Crew Store",
    company: "Dimsum Mentai Nakama",
    period: "April 2026 – Juli 2026",
    type: "Supporting Experience",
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
    skills: ["Stock Opname", "Inventory", "Data Checking", "SOP", "Teamwork"]
  },
  {
    role: "Admin Media Sosial",
    company: "Nafa Laundry",
    period: "Februari 2025 – Agustus 2025 (7 Bulan)",
    type: "Supporting Experience",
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
    skills: [
      "Social Media Management",
      "Content Creation",
      "Copywriting",
      "Customer Service"
    ]
  },
  {
    role: "Runner",
    company: "Chong Qing Hot Pot",
    period: "2024",
    type: "Supporting Experience",
    description: [
      "Membantu kelancaran operasional restoran dalam mendukung kebutuhan pelayanan pelanggan.",
      "Mengantarkan makanan dan minuman dari area dapur ke meja pelanggan secara cepat dan tepat.",
      "Membantu memastikan area kerja dan pelayanan tetap rapi, bersih, dan terorganisir.",
      "Berkoordinasi dengan tim untuk memastikan pesanan pelanggan dapat disajikan sesuai prosedur yang berlaku.",
      "Bekerja secara cepat, disiplin, dan bertanggung jawab dalam lingkungan kerja yang dinamis.",
      "Mengikuti SOP perusahaan dalam menjalankan tugas dan menjaga kualitas pelayanan.",
      "Bekerja sama dengan anggota tim untuk mendukung kelancaran operasional restoran dan memberikan pelayanan yang baik kepada pelanggan."
    ],
    skills: ["Customer Service", "Teamwork", "Communication", "SOP"]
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
    period: "Semester 7 · Active Student",
    statusBadge: "S1 Sistem Informasi · Semester 7",
    details:
      "Berfokus pada analisis, perancangan, pengembangan, dan penerapan sistem informasi untuk mendukung kebutuhan bisnis dan organisasi. Mempelajari rekayasa perangkat lunak, pengembangan aplikasi berbasis web, pemrograman, manajemen database, analisis proses bisnis, serta sistem informasi manajemen.",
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
    details:
      "Fokus pada ilmu pengetahuan alam, matematika, dan dasar teknologi informasi."
  }
];

export const skillsData = {
  technical: [
    "Microsoft Office",
    "Digital Administration",
    "Data Entry",
    "Stock Management",
    "Stock Opname (Daily & General SO)",
    "Internet & Email"
  ],
  soft: [
    "Communication",
    "Problem Solving",
    "Client Communication",
    "Project Management",
    "Teamwork",
    "Discipline",
    "Time Management",
    "Attention to Detail",
    "SOP Compliance",
    "Fast Learning",
    "Adaptability"
  ]
};

// Ordered with technology-related certifications first
export const certifications: Certification[] = [
  {
    title: "Short Class — Introduction to Frontend",
    issuer: "MySkill",
    date: "18 Maret 2023",
    description:
      "Mengikuti short class Introduction to Frontend dalam bidang Software Engineering yang memberikan pemahaman dasar mengenai pengembangan antarmuka website (frontend), struktur halaman, serta konsep dasar yang digunakan dalam membangun tampilan aplikasi web.",
    link: "https://drive.google.com/file/d/1spm_ZPdq0cBq94cXP_wfC1zJjonKZmUq/view?usp=drivesdk"
  },
  {
    title: "Short Class — Intro to HTML",
    issuer: "MySkill",
    date: "11 Februari 2023",
    description:
      "Mengikuti short class Intro to HTML yang membahas dasar-dasar HTML sebagai fondasi dalam pengembangan website, termasuk pemahaman struktur dokumen HTML dan penggunaan elemen HTML untuk membangun halaman web.",
    link: "https://drive.google.com/file/d/1aYMfEOQsw9s_QBjqWt3T8Okkygm8_-b-/view?usp=drivesdk"
  },
  {
    title: "Participant",
    issuer: "9th IndonesiaNEXT Summit (Telkomsel)",
    date: "18 September 2025",
    location: "Jakarta",
    description:
      "Program pengembangan talenta digital dengan tema: AI Sharpening Youths.",
    link: "https://drive.google.com/file/d/1LpNbm89HZOijofQju29OjvEAcjwwFiFA/view?usp=drivesdk"
  },
  {
    title: "Participant",
    issuer:
      "Penerbit Erlangga bekerja sama dengan Program Studi Teknik Informatika dan Program Studi Sistem Informasi Universitas Indraprasta PGRI",
    date: "30 Juni 2026",
    location: "Balai Komando Cijantung",
    description:
      "Berpartisipasi dalam Edutainment Seminar yang membahas peluang karir dan bisnis di era Artificial Intelligence (AI), sebagai bagian dari kegiatan pengembangan wawasan dan pemahaman mengenai perkembangan teknologi serta peluang profesional di era digital.",
    link: "https://drive.google.com/file/d/1Dfv0w2UP4I8bB7i6rzlum7kgjLAQ06BS/view?usp=drivesdk"
  },
  {
    title: "Short Class — HR Talent Management",
    issuer: "MySkill",
    date: "3 Agustus 2026",
    description:
      "Mengikuti short class HR Talent Management pada bidang Human Resource yang membahas dasar pengelolaan dan pengembangan talenta dalam organisasi sebagai bagian dari manajemen sumber daya manusia.",
    link: "https://drive.google.com/file/d/1xve8-N_5oHYiBRw3Ig3fq3f1AWGMQisg/view?usp=drivesdk"
  }
];

export const languages: Language[] = [
  { name: "Bahasa Indonesia", level: "Native" },
  { name: "Bahasa Inggris", level: "Basic" }
];

export const additionalInfo: string[] = [
  "Terbuka untuk posisi Web Developer, Frontend Developer, atau magang IT",
  "Siap bekerja secara individu maupun dalam tim",
  "Memiliki minat berkembang di bidang pengembangan web & sistem informasi",
  "Mampu beradaptasi dengan lingkungan kerja baru",
  "Memiliki semangat belajar yang tinggi"
];
