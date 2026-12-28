import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Organization from "./components/Organization";
import Education from "./components/Education";
import Certification from "./components/Certification";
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
      return false; // Default to high-contrast Light Theme
    }
    return false;
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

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
        
        {/* Animated Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-1.5 bg-[#0047ff] origin-left z-[60]"
        />

        {/* Navigation */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onDownloadResume={() => setIsResumeOpen(true)}
        />

        {/* Main Sections */}
        <main>
          {/* Home / Hero */}
          <Hero onDownloadResume={() => setIsResumeOpen(true)} />

          {/* About Me */}
          <About />

          {/* Skills */}
          <Skills />

          {/* Projects */}
          <Projects />

          {/* Work Experience */}
          <Experience />

          {/* Organizational Experience */}
          <Organization />

          {/* Education */}
          <Education />

          {/* Certification & Training + Languages + Additional Info */}
          <Certification />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Back to Top Button with Spring */}
        <motion.button
          whileHover={{ scale: 1.15, rotate: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className={`fixed bottom-6 right-6 z-40 p-3.5 bg-[#0047ff] text-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] border-2 border-black dark:border-white transition-all duration-300 cursor-pointer ${
            showScrollTop ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-6 pointer-events-none"
          }`}
        >
          <ArrowUp className="w-5 h-5 stroke-[3]" />
        </motion.button>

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
