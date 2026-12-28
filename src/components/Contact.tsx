import React, { useState } from "react";
import { Mail, MapPin, Instagram, Copy, Check, ArrowUpRight, Send, MessageCircle, Sparkles } from "lucide-react";
import { profileData } from "../data";
import { motion, AnimatePresence } from "motion/react";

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
    setTimeout(() => {
      setCopiedKey(null);
    }, 2500);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true }}
            className="inline-block mb-3"
          >
            <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-widest px-3.5 py-1 border-[2.5px] border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]">
              GET IN TOUCH
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-['Archivo_Black',sans-serif] font-black text-4xl sm:text-5xl md:text-6xl text-black dark:text-white uppercase tracking-tight"
          >
            LET'S CONNECT
          </motion.h2>
        </div>

        {/* Bento Contact Grid with Motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Email Box */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -5, boxShadow: "9px 9px 0px #0047ff" }}
            className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-7 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] flex flex-col justify-between transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => handleCopy(e, profileData.email, "email")}
                  className="font-mono text-[10px] font-black uppercase px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center gap-1 shadow-[2px_2px_0px_#000]"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span>TERSALIN!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>SALIN</span>
                    </>
                  )}
                </motion.button>
              </div>

              <h3 className="font-['Archivo_Black',sans-serif] font-black text-xl text-black dark:text-white uppercase mb-1">
                EMAIL DIRECT
              </h3>
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 font-bold truncate mb-6">
                {profileData.email}
              </p>
            </div>

            <motion.a
              whileTap={{ scale: 0.97 }}
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileData.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-black text-white dark:bg-white dark:text-black py-3 border-2 border-black font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-wider hover:bg-[#0047ff] hover:text-white dark:hover:bg-[#0047ff] dark:hover:text-white transition-all shadow-[2px_2px_0px_#0047ff]"
            >
              <span>KIRIM EMAIL (GMAIL)</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </motion.a>
          </motion.div>

          {/* WhatsApp Box */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ y: -5, boxShadow: "9px 9px 0px #0047ff" }}
            className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-7 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] flex flex-col justify-between transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-emerald-500 text-black border-2 border-black flex items-center justify-center">
                  <WhatsAppIcon className="w-5 h-5 fill-black" />
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => handleCopy(e, "085285538963", "phone")}
                  className="font-mono text-[10px] font-black uppercase px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center gap-1 shadow-[2px_2px_0px_#000]"
                >
                  {copiedKey === "phone" ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span>TERSALIN!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>SALIN</span>
                    </>
                  )}
                </motion.button>
              </div>

              <h3 className="font-['Archivo_Black',sans-serif] font-black text-xl text-black dark:text-white uppercase mb-1">
                WHATSAPP CHAT
              </h3>
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 font-bold mb-6">
                0852-8553-8963
              </p>
            </div>

            <motion.a
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/6285285538963"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0047ff] text-white py-3 border-2 border-black font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-wider hover:bg-black transition-all shadow-[2px_2px_0px_#000]"
            >
              <span>CHAT LANGSUNG DI WA</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </motion.a>
          </motion.div>

          {/* Social Channels */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ y: -5, boxShadow: "9px 9px 0px #0047ff" }}
            className="bg-white dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-7 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] flex flex-col justify-between transition-all"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-black text-white dark:bg-white dark:text-black border-2 border-black flex items-center justify-center">
                  <Instagram className="w-5 h-5" />
                </div>
              </div>

              <h3 className="font-['Archivo_Black',sans-serif] font-black text-xl text-black dark:text-white uppercase mb-1">
                SOCIAL SIGNALS
              </h3>
              <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 font-bold mb-6">
                Follow updates, works & reels
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={profileData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white py-2.5 border-2 border-black dark:border-white font-mono text-[11px] font-black uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shadow-[2px_2px_0px_#000]"
              >
                <span>INSTAGRAM</span>
                <ArrowUpRight className="w-3 h-3 stroke-[3]" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={profileData.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white py-2.5 border-2 border-black dark:border-white font-mono text-[11px] font-black uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shadow-[2px_2px_0px_#000]"
              >
                <span>TIKTOK</span>
                <ArrowUpRight className="w-3 h-3 stroke-[3]" />
              </motion.a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
