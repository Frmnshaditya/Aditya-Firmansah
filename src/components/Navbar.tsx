import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Download, Loader2, Check, Send, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCvDownload } from "../context/CvDownloadContext";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onDownloadResume?: () => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { downloadCv, isDownloading, downloadStatus } = useCvDownload();

  const menuItems = [
    { id: "home", label: "HELLO", desc: "Hero & Identitas" },
    { id: "about", label: "WHO AM I?", desc: "Profil & Latar Belakang" },
    { id: "skills", label: "SKILLS", desc: "Keahlian & Arsenal" },
    { id: "projects", label: "WORK", desc: "Proyek Nyata" },
    { id: "experience", label: "EXPERIENCE", desc: "Pengalaman Kerja" },
    { id: "organization", label: "LEADERSHIP", desc: "Organisasi" },
    { id: "education", label: "ACADEMICS", desc: "Pendidikan & UNINDRA" },
    { id: "certification", label: "CERTIFICATES", desc: "Sertifikasi & Pelatihan" },
    { id: "contact", label: "CONTACT", desc: "Kontak & Chat" },
  ];

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = menuItems.map((item) => document.getElementById(item.id));
          const scrollPosition = window.scrollY + 200;

          for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            if (section && section.offsetTop <= scrollPosition) {
              setActiveSection(menuItems[i].id);
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const scrollToTarget = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 76;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = Math.max(0, elementPosition - navOffset);

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    
    // Immediate and delayed scroll to guarantee execution regardless of drawer transition
    scrollToTarget(id);
    setTimeout(() => {
      scrollToTarget(id);
    }, 150);
  };

  return (
    <header
      id="navbar"
      className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-black border-b-[3px] border-black dark:border-white transition-colors duration-150"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Left Side: Hamburger trigger & Brand HELLO! */}
        <div className="flex items-center gap-4 sm:gap-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Buka navigasi menu"
            className="p-2 -ml-2 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {isOpen ? (
              <X className="w-7 h-7 stroke-[3]" />
            ) : (
              <div className="flex flex-col gap-1.5 w-6 sm:w-7 justify-center py-1">
                <span className="h-[3.5px] w-full bg-black dark:bg-white transition-all"></span>
                <span className="h-[3.5px] w-full bg-black dark:bg-white transition-all"></span>
                <span className="h-[3.5px] w-full bg-black dark:bg-white transition-all"></span>
              </div>
            )}
          </motion.button>

          {/* HELLO! Brand Heading */}
          <div
            onClick={() => handleNavClick("home")}
            className="cursor-pointer select-none group flex items-center"
          >
            <span className="font-['Archivo_Black',sans-serif] font-black text-2xl sm:text-3xl tracking-tight text-black dark:text-white uppercase transition-transform group-hover:skew-x-[-4deg]">
              HELLO!
            </span>
          </div>
        </div>

        {/* Desktop Quick Menu */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {menuItems.slice(1, 6).map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1.5 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                activeSection === item.id
                  ? "bg-[#0047ff] text-white border-2 border-black shadow-[2px_2px_0px_#000] dark:border-white dark:shadow-[2px_2px_0px_#fff]"
                  : "text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10"
              }`}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
            aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-black" />}
          </motion.button>

          {/* Download CV */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => downloadCv()}
            disabled={isDownloading}
            className="hidden sm:flex items-center gap-1.5 bg-white dark:bg-zinc-900 text-black dark:text-white border-2 border-black dark:border-white px-3.5 py-2 text-xs font-mono font-bold tracking-wider uppercase shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#000] transition-all cursor-pointer disabled:opacity-50"
          >
            {isDownloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0047ff]" />
            ) : downloadStatus === "success" ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>CV</span>
          </motion.button>

          {/* SAY HELLO CTA Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleNavClick("contact")}
            className="flex items-center gap-2 bg-[#0047ff] text-white px-4 sm:px-5 py-2 border-2 border-black dark:border-white text-xs sm:text-sm font-['Archivo_Black',sans-serif] font-black uppercase tracking-wider shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 hidden xs:inline" />
            <span>SAY HELLO</span>
          </motion.button>
        </div>
      </div>

      {/* Slide-out / Dropdown Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t-[3px] border-black dark:border-white bg-white dark:bg-black overflow-hidden shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {menuItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.02, x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleNavClick(item.id)}
                  className={`p-4 border-2 border-black dark:border-white text-left font-['Archivo_Black',sans-serif] text-base uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer ${
                    activeSection === item.id
                      ? "bg-[#0047ff] text-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff]"
                      : "bg-white dark:bg-zinc-900 text-black dark:text-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="text-sm sm:text-base">{item.label}</span>
                    <span className="font-mono text-[10px] font-normal normal-case opacity-70 tracking-normal">
                      {item.desc}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.button>
              ))}

              <div className="sm:col-span-2 lg:col-span-3 pt-2 flex flex-col sm:flex-row gap-3">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsOpen(false);
                    downloadCv();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-3.5 border-2 border-black dark:border-white text-xs font-mono font-bold tracking-widest uppercase shadow-[4px_4px_0px_#0047ff] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>DOWNLOAD CURRICULUM VITAE (PDF)</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
