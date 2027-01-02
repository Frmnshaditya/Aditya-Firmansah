import { ArrowUpRight, Download, Code2, Briefcase, Globe, Award } from "lucide-react";
import { profileData } from "../data";

interface HeroProps {
  onDownloadResume?: () => void;
}

export default function Hero({ onDownloadResume }: HeroProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - 72);
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const stats = [
    { label: "PROJECTS", val: "4+", sub: "Web Apps & Freelance", icon: Code2 },
    { label: "INTERNSHIP", val: "1", sub: "Kemenag RI (4 Bulan)", icon: Briefcase },
    { label: "FREELANCE", val: "1", sub: "Digital Invitation Service", icon: Globe },
    { label: "CERTIFICATIONS", val: "5", sub: "MySkill, Telkomsel & UNINDRA", icon: Award }
  ];

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 pb-16 sm:pb-24 bg-white dark:bg-black transition-colors border-b-2 border-black dark:border-white"
    >
      {/* Subtle static dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.08] bg-[radial-gradient(#0047ff_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Status Indicator */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
            <span className="font-mono text-[11px] font-black tracking-wider uppercase text-black dark:text-white">
              Open to Web Developer &amp; Internship Opportunities
            </span>
          </div>
        </div>

        {/* Main Identity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          <div className="lg:col-span-8">
            <h1 className="font-['Archivo_Black',sans-serif] font-black text-4xl sm:text-6xl md:text-7xl text-black dark:text-white uppercase tracking-tight leading-[0.98] mb-3">
              {profileData.name}
            </h1>
            <p className="font-['Archivo_Black',sans-serif] font-black text-2xl sm:text-4xl md:text-5xl text-[#0047ff] uppercase tracking-tight leading-tight mb-4">
              {profileData.roleHeadline}
            </p>
            <p className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-5">
              {profileData.subHeadline}
            </p>

            <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed max-w-2xl mb-6">
              {profileData.creativeManifesto}
            </p>

            {/* Primary Focus Areas */}
            <div className="flex flex-wrap gap-2 mb-6">
              {profileData.focusAreas.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-zinc-800 dark:text-zinc-200 px-2.5 py-1 bg-zinc-100 dark:bg-zinc-900 border border-black/30 dark:border-white/30"
                >
                  <span className="text-[#0047ff] font-black">•</span>
                  {item}
                </span>
              ))}
            </div>

            {/* Core Tech Badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {profileData.heroTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-black text-white dark:bg-white dark:text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black dark:border-white"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="bg-[#0047ff] text-white px-6 sm:px-7 py-3.5 font-['Archivo_Black',sans-serif] font-black text-xs sm:text-sm tracking-wider uppercase border-2 border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:bg-black dark:hover:bg-white dark:hover:text-black active:translate-x-0.5 active:translate-y-0.5 transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>LIHAT PROYEK</span>
                <ArrowUpRight className="w-4 h-4 stroke-[3]" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="bg-white dark:bg-zinc-900 text-black dark:text-white px-6 py-3.5 font-mono font-black text-xs sm:text-sm tracking-wider uppercase border-2 border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:bg-zinc-100 dark:hover:bg-zinc-800 active:translate-x-0.5 active:translate-y-0.5 transition-colors cursor-pointer"
              >
                HUBUNGI SAYA
              </button>

              {onDownloadResume && (
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white px-5 py-3.5 font-mono font-black text-xs sm:text-sm tracking-wider uppercase border-2 border-black dark:border-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>CV</span>
                </button>
              )}
            </div>
          </div>

          {/* Portrait Column */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative flex flex-col items-center">
              <div className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full border-[3px] border-black dark:border-white bg-zinc-900 shadow-[6px_6px_0px_#0047ff] overflow-hidden shrink-0">
                <img
                  src={profileData.avatar}
                  alt={profileData.name}
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-4 px-3.5 py-1.5 bg-zinc-50 dark:bg-zinc-900 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] flex items-center gap-3 font-mono text-[11px] font-bold">
                <span className="text-black dark:text-white uppercase">UNINDRA · S1 SI</span>
                <span className="text-[#0047ff] font-black uppercase">SEMESTER 7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Homepage Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-8 border-t-2 border-black dark:border-white">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="p-4 sm:p-5 bg-zinc-50 dark:bg-zinc-900 border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[10px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#0047ff]" />
                </div>
                <p className="font-['Archivo_Black',sans-serif] font-black text-2xl sm:text-3xl text-black dark:text-white leading-none mb-1">
                  {stat.val}
                </p>
                <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400 font-bold">
                  {stat.sub}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
