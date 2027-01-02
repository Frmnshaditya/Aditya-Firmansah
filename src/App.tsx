import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certification from "./components/Certification";
import AdditionalSkills from "./components/AdditionalSkills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PrintableResume from "./components/PrintableResume";
import { CvDownloadProvider } from "./context/CvDownloadContext";
import CvExportTemplate from "./components/CvExportTemplate";
import CvToast from "./components/CvToast";

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("darkMode");
      if (saved !== null) {
        return saved === "true";
      }
      return false;
    }
    return false;
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 400);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <CvDownloadProvider>
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white selection:bg-[#0047ff] selection:text-white transition-colors duration-200 antialiased font-sans relative">
        {/* Navigation */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onDownloadResume={() => setIsResumeOpen(true)}
        />

        {/* Main Sections — 01 to 09 */}
        <main>
          {/* 01 Hero */}
          <Hero onDownloadResume={() => setIsResumeOpen(true)} />

          {/* 02 About Me */}
          <About />

          {/* 03 Tech Stack */}
          <Skills />

          {/* 04 Featured Projects */}
          <Projects />

          {/* 05 Experience (Intern, Freelance, Supporting & Organization) */}
          <Experience />

          {/* 06 Education */}
          <Education />

          {/* 07 Certifications & Training */}
          <Certification />

          {/* 08 Additional Skills */}
          <AdditionalSkills />

          {/* 09 Contact */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className={`fixed bottom-6 right-6 z-40 p-3 bg-[#0047ff] text-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] border-2 border-black dark:border-white transition-all duration-200 cursor-pointer hover:bg-black ${
            showScrollTop
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-6 pointer-events-none"
          }`}
        >
          <ArrowUp className="w-5 h-5 stroke-[3]" />
        </button>

        {/* Printable/Save CV Modal Overlay */}
        <PrintableResume
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Dedicated Hidden A4 Vector/Pixel-Perfect CV Export Container */}
        <CvExportTemplate />

        {/* Interactive Toast Notifications */}
        <CvToast />
      </div>
    </CvDownloadProvider>
  );
}
