import { ArrowUp, Instagram } from "lucide-react";
import { profileData } from "../data";
import { motion } from "motion/react";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.454L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.03-5.124-2.902-6.994C16.562 1.876 14.079 1.05 11.44 1.05c-5.441 0-9.866 4.415-9.87 9.869 0 1.777.464 3.513 1.342 5.045l-.995 3.633 3.73-.978zm12.38-5.35c-.33-.165-1.951-.963-2.251-1.072-.3-.11-.518-.165-.736.165-.218.33-.843 1.072-1.034 1.292-.19.219-.382.247-.712.082-1.745-.873-2.923-1.536-4.084-2.529-.307-.263-.092-.41.112-.616.184-.184.33-.385.495-.578.165-.192.247-.33.382-.605.137-.275.068-.522-.034-.728-.103-.207-.736-1.773-.997-2.42-.254-.618-.517-.534-.712-.544-.184-.01-.397-.012-.61-.012-.213 0-.56.08-.853.4-.293.32-1.12 1.096-1.12 2.673 0 1.578 1.147 3.1 1.306 3.313.16.213 2.257 3.447 5.467 4.837.763.33 1.357.527 1.821.674.767.244 1.467.21 2.02.127.618-.093 1.951-.798 2.224-1.528.273-.73.273-1.356.191-1.488-.081-.132-.3-.213-.63-.378z" />
  </svg>
);

const TiktokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.94-1.74-.22-.21-.42-.45-.61-.7-.01 2.76-.01 5.51-.01 8.26 0 1.38-.28 2.79-.95 4.01-.79 1.45-2.22 2.6-3.83 3.05-1.57.44-3.32.35-4.82-.3-1.63-.7-2.92-2.12-3.48-3.79-.57-1.73-.39-3.7.53-5.27.87-1.46 2.4-2.51 4.09-2.75V12.1c-1.12.16-2.18.79-2.82 1.73-.65.97-.83 2.22-.51 3.35.31 1.09 1.15 2 2.21 2.42 1.07.42 2.32.29 3.28-.35.88-.58 1.41-1.6 1.41-2.65V.02z" />
  </svg>
);

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black text-white border-t-[3px] border-black dark:border-white">
      {/* Big Ticker Marquee Footer Bar */}
      <div className="bg-[#0047ff] text-white py-3 border-b-[3px] border-black overflow-hidden flex items-center select-none font-['Archivo_Black',sans-serif] text-sm uppercase tracking-widest">
        <div className="flex shrink-0 animate-marquee gap-8 whitespace-nowrap">
          <span>★ ADITYA FIRMANSAH</span>
          <span>★ CREATIVE REBEL</span>
          <span>★ AVAILABLE FOR COLLABORATIONS</span>
          <span>★ JAKARTA, INDONESIA</span>
          <span>★ UI/UX • BRANDING • DEV</span>
          <span>★ ADITYA FIRMANSAH</span>
          <span>★ CREATIVE REBEL</span>
          <span>★ AVAILABLE FOR COLLABORATIONS</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b-2 border-zinc-800">
          
          {/* Brand Big Headline */}
          <div>
            <span className="font-['Archivo_Black',sans-serif] font-black text-2xl sm:text-3xl text-white uppercase tracking-tight block">
              ADITYA FIRMANSAH
            </span>
            <p className="font-mono text-xs font-bold text-zinc-400 mt-1 uppercase tracking-wider">
              Creative Rebel • Systems & Brand Strategist
            </p>
          </div>

          {/* Nav & Socials */}
          <div className="flex flex-wrap items-center gap-6">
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
            <a
              href="https://wa.me/6285285538963"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-black uppercase text-zinc-300 hover:text-white transition-colors"
            >
              WhatsApp
            </a>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white text-black font-['Archivo_Black',sans-serif] font-black text-xs uppercase border-2 border-white shadow-[3px_3px_0px_#0047ff] hover:bg-[#0047ff] hover:text-white transition-all cursor-pointer"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
          <span>© {new Date().getFullYear()} ADITYA FIRMANSAH. ALL RIGHTS RESERVED.</span>
          <span className="text-[#0047ff] font-black">NEO-BRUTALIST ARCHETYPE</span>
        </div>
      </div>
    </footer>
  );
}
