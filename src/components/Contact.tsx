import React, { useState } from "react";
import { Mail, Instagram, Copy, Check, ArrowUpRight, Linkedin, Github } from "lucide-react";
import { profileData } from "../data";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.454L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.03-5.124-2.902-6.994C16.562 1.876 14.079 1.05 11.44 1.05c-5.441 0-9.866 4.415-9.87 9.869 0 1.777.464 3.513 1.342 5.045l-.995 3.633 3.73-.978zm12.38-5.35c-.33-.165-1.951-.963-2.251-1.072-.3-.11-.518-.165-.736.165-.218.33-.843 1.072-1.034 1.292-.19.219-.382.247-.712.082-1.745-.873-2.923-1.536-4.084-2.529-.307-.263-.092-.41.112-.616.184-.184.33-.385.495-.578.165-.192.247-.33.382-.605.137-.275.068-.522-.034-.728-.103-.207-.736-1.773-.997-2.42-.254-.618-.517-.534-.712-.544-.184-.01-.397-.012-.61-.012-.213 0-.56.08-.853.4-.293.32-1.12 1.096-1.12 2.673 0 1.578 1.147 3.1 1.306 3.313.16.213 2.257 3.447 5.467 4.837.763.33 1.357.527 1.821.674.767.244 1.467.21 2.02.127.618-.093 1.951-.798 2.224-1.528.273-.73.273-1.356.191-1.488-.081-.132-.3-.213-.63-.378z" />
  </svg>
);

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, text: string, key: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-white dark:bg-black transition-colors border-b-2 border-black dark:border-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] mb-3">
            09 • CONTACT
          </span>
          <h2 className="font-['Archivo_Black',sans-serif] font-black text-3xl sm:text-4xl md:text-5xl text-black dark:text-white uppercase tracking-tight">
            LET&apos;S BUILD SOMETHING TOGETHER
          </h2>
          <p className="font-mono text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            Terbuka untuk peluang kerja, magang Web Developer, maupun kolaborasi pembuatan website.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Me */}
          <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0047ff] flex flex-col justify-between transition-[transform,box-shadow] duration-150">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, profileData.email, "email")}
                  className="font-mono text-[10px] font-black uppercase px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span>TERSALIN</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>SALIN</span>
                    </>
                  )}
                </button>
              </div>
              <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg text-black dark:text-white uppercase mb-1">
                Email Me
              </h3>
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 font-bold break-all mb-6">
                {profileData.email}
              </p>
            </div>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileData.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-black text-white dark:bg-white dark:text-black py-2.5 border-2 border-black font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-wider hover:bg-[#0047ff] hover:text-white dark:hover:bg-[#0047ff] dark:hover:text-white transition-colors"
            >
              <span>EMAIL ME</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0047ff] flex flex-col justify-between transition-[transform,box-shadow] duration-150">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-emerald-500 text-black border-2 border-black flex items-center justify-center">
                  <WhatsAppIcon className="w-5 h-5 fill-black" />
                </div>
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, profileData.phone, "phone")}
                  className="font-mono text-[10px] font-black uppercase px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                >
                  {copiedKey === "phone" ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span>TERSALIN</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>SALIN</span>
                    </>
                  )}
                </button>
              </div>
              <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg text-black dark:text-white uppercase mb-1">
                WhatsApp
              </h3>
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 font-bold mb-6">
                0852-8553-8963
              </p>
            </div>

            <a
              href={profileData.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0047ff] text-white py-2.5 border-2 border-black font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-wider hover:bg-black transition-colors"
            >
              <span>WHATSAPP</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </a>
          </div>

          {/* Active Profiles & Socials */}
          <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0047ff] flex flex-col justify-between transition-[transform,box-shadow] duration-150">
            <div>
              <div className="w-10 h-10 bg-black text-white dark:bg-white dark:text-black border-2 border-black flex items-center justify-center mb-4">
                <Instagram className="w-5 h-5" />
              </div>
              <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg text-black dark:text-white uppercase mb-1">
                Social &amp; Profiles
              </h3>
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 font-bold mb-6">
                Terhubung melalui akun aktif
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {profileData.linkedin && (
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white py-2.5 border-2 border-black dark:border-white font-mono text-[11px] font-black uppercase hover:bg-[#0047ff] hover:text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LINKEDIN</span>
                </a>
              )}
              {profileData.github && (
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white py-2.5 border-2 border-black dark:border-white font-mono text-[11px] font-black uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GITHUB</span>
                </a>
              )}
              <a
                href={profileData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white py-2.5 border-2 border-black dark:border-white font-mono text-[11px] font-black uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                <span>INSTAGRAM</span>
                <ArrowUpRight className="w-3 h-3 stroke-[3]" />
              </a>
              <a
                href={profileData.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white py-2.5 border-2 border-black dark:border-white font-mono text-[11px] font-black uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                <span>TIKTOK</span>
                <ArrowUpRight className="w-3 h-3 stroke-[3]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
