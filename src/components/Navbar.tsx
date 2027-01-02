import { useState, useEffect } from "react";
import { X, Sun, Moon, Download, Loader2, Check, Send, ArrowRight } from "lucide-react";
import { useCvDownload } from "../context/CvDownloadContext";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onDownloadResume?: () => void;
}

const primaryNavItems = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "contact", label: "CONTACT" }
];

const drawerItems = [
  { id: "home", label: "HOME", desc: "Identitas & Ringkasan" },
  { id: "about", label: "ABOUT", desc: "Profil & Latar Belakang" },
  { id: "skills", label: "TECH STACK", desc: "Frontend, Backend, DB & Tools" },
  { id: "projects", label: "PROJECTS", desc: "Selected Works (4 Proyek)" },
  { id: "experience", label: "EXPERIENCE", desc: "Magang, Freelance & Kerja" },
  { id: "education", label: "EDUCATION", desc: "Riwayat Pendidikan" },
  { id: "certification", label: "CERTIFICATIONS", desc: "Sertifikasi & Pelatihan" },
  { id: "additional-skills", label: "ADDITIONAL SKILLS", desc: "Kemampuan Pendukung" },
  { id: "contact", label: "CONTACT", desc: "Email, WhatsApp & Sosmed" }
];

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { downloadCv, isDownloading, downloadStatus } = useCvDownload();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + 180;
          for (let i = primaryNavItems.length - 1; i >= 0; i--) {
            const el = document.getElementById(primaryNavItems[i].id);
            if (el && el.offsetTop <= scrollPosition) {
              setActiveSection(primaryNavItems[i].id);
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 72;
      const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - navOffset);
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      id="navbar"
      className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-black border-b-2 border-black dark:border-white transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        {/* Left: Hamburger + Wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Buka navigasi menu"
            className="p-2 -ml-1.5 sm:-ml-2 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer shrink-0"
          >
            {isOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            ) : (
              <div className="flex flex-col gap-1.5 w-5 sm:w-6 justify-center py-0.5">
                <span className="h-[2.5px] w-full bg-black dark:bg-white" />
                <span className="h-[2.5px] w-full bg-black dark:bg-white" />
                <span className="h-[2.5px] w-full bg-black dark:bg-white" />
              </div>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="cursor-pointer select-none flex items-center text-left min-w-0"
          >
            <span className="font-['Archivo_Black',sans-serif] font-black text-[13px] sm:text-base lg:text-[15px] xl:text-lg tracking-tight text-black dark:text-white uppercase whitespace-nowrap truncate hover:text-[#0047ff] transition-colors">
              ADITYA FIRMANSAH
            </span>
          </button>
        </div>

        {/* Center: Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0" aria-label="Navigasi utama">
          {primaryNavItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`px-2 xl:px-3 py-1.5 text-[11px] xl:text-xs font-mono font-bold tracking-wider uppercase whitespace-nowrap transition-colors cursor-pointer border-2 ${
                activeSection === item.id
                  ? "bg-[#0047ff] text-white border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff]"
                  : "border-transparent text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Theme + CV + Contact */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="p-1.5 sm:p-2 border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" /> : <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black" />}
          </button>

          <button
            type="button"
            onClick={() => downloadCv()}
            disabled={isDownloading}
            className="hidden sm:inline-flex items-center gap-1.5 bg-white dark:bg-zinc-900 text-black dark:text-white border-2 border-black dark:border-white px-2.5 xl:px-3 py-1.5 text-[11px] xl:text-xs font-mono font-bold tracking-wider uppercase whitespace-nowrap shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isDownloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0047ff]" />
            ) : downloadStatus === "success" ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="inline-flex items-center gap-1.5 bg-[#0047ff] text-white px-2.5 sm:px-3.5 xl:px-4 py-1.5 border-2 border-black dark:border-white text-[10px] sm:text-xs font-['Archivo_Black',sans-serif] font-black uppercase tracking-wider whitespace-nowrap shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:bg-black dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 hidden xl:inline" />
            <span>HIRE ME</span>
          </button>
        </div>
      </div>

      {/* Dropdown Navigation Drawer */}
      {isOpen && (
        <div className="border-t-2 border-black dark:border-white bg-white dark:bg-black shadow-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {drawerItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`p-3.5 border-2 border-black dark:border-white text-left flex items-center justify-between transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? "bg-[#0047ff] text-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]"
                    : "bg-white dark:bg-zinc-900 text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-['Archivo_Black',sans-serif] text-sm uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] opacity-75">{item.desc}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            ))}

            <div className="sm:col-span-2 lg:col-span-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  downloadCv();
                }}
                className="w-full flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-3 border-2 border-black dark:border-white text-xs font-mono font-bold tracking-widest uppercase shadow-[3px_3px_0px_#0047ff] cursor-pointer hover:bg-[#0047ff] hover:text-white transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD CURRICULUM VITAE (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
