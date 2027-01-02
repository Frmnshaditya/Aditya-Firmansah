import { ArrowUp } from "lucide-react";
import { profileData } from "../data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black text-white border-t-2 border-black dark:border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-zinc-800">
          <div>
            <span className="font-['Archivo_Black',sans-serif] font-black text-xl sm:text-2xl text-white uppercase tracking-tight block">
              {profileData.name}
            </span>
            <p className="font-mono text-xs font-bold text-zinc-400 mt-1 uppercase tracking-wider">
              Web Developer • Frontend &amp; Information Systems
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${profileData.email}`}
              className="font-mono text-xs font-black uppercase text-zinc-300 hover:text-white transition-colors"
            >
              Email
            </a>
            <a
              href={profileData.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-black uppercase text-zinc-300 hover:text-white transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={profileData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-black uppercase text-zinc-300 hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={profileData.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-black uppercase text-zinc-300 hover:text-white transition-colors"
            >
              TikTok
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-black font-['Archivo_Black',sans-serif] font-black text-xs uppercase border-2 border-white shadow-[2px_2px_0px_#0047ff] hover:bg-[#0047ff] hover:text-white transition-colors cursor-pointer"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
          <span>© {new Date().getFullYear()} {profileData.name}. ALL RIGHTS RESERVED.</span>
          <span className="text-[#0047ff] font-black">WEB DEVELOPER PORTFOLIO</span>
        </div>
      </div>
    </footer>
  );
}
