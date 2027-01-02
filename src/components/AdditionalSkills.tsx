import { Globe2, CheckCircle, Wrench, Briefcase } from "lucide-react";
import { skillsData, languages, additionalInfo } from "../data";

export default function AdditionalSkills() {
  return (
    <section
      id="additional-skills"
      className="py-16 sm:py-24 bg-zinc-50 dark:bg-zinc-950 transition-colors border-b-2 border-black dark:border-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] mb-3">
            08 • SUPPORTING
          </span>
          <h2 className="font-['Archivo_Black',sans-serif] font-black text-3xl sm:text-4xl md:text-5xl text-black dark:text-white uppercase tracking-tight">
            ADDITIONAL SKILLS
          </h2>
          <p className="font-mono text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            Kemampuan pendukung non-teknis, administrasi operasional, dan etos kerja yang melengkapi peran sebagai Web Developer.
          </p>
        </div>

        {/* Supporting Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Operational & Digital Support */}
          <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff]">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b-2 border-black dark:border-white">
              <div className="w-9 h-9 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center shrink-0">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-['Archivo_Black',sans-serif] text-base font-black text-black dark:text-white uppercase">
                  Operations & Administration
                </h3>
                <p className="font-mono text-[10px] font-bold text-zinc-500 uppercase">
                  Kemampuan pendukung operasional
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillsData.technical.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white font-mono text-xs font-bold text-black dark:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff]">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b-2 border-black dark:border-white">
              <div className="w-9 h-9 bg-black dark:bg-white text-white dark:text-black border-2 border-black flex items-center justify-center shrink-0">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-['Archivo_Black',sans-serif] text-base font-black text-black dark:text-white uppercase">
                  Soft Skills & Work Ethics
                </h3>
                <p className="font-mono text-[10px] font-bold text-zinc-500 uppercase">
                  Komunikasi, kolaborasi & kedisiplinan
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillsData.soft.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white font-mono text-xs font-bold text-black dark:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Languages & Profile Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff]">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b-2 border-black dark:border-white">
              <div className="w-9 h-9 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center shrink-0">
                <Globe2 className="w-4 h-4" />
              </div>
              <h3 className="font-['Archivo_Black',sans-serif] text-base font-black text-black dark:text-white uppercase">
                Languages
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white font-mono text-xs font-bold text-black dark:text-white"
                >
                  <span className="uppercase">{lang.name}</span>
                  <span className="bg-[#0047ff] text-white px-2 py-0.5 text-[10px] uppercase font-black">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff]">
            <div className="flex items-center gap-3 mb-5 pb-3 border-b-2 border-black dark:border-white">
              <div className="w-9 h-9 bg-black dark:bg-white text-white dark:text-black border-2 border-black flex items-center justify-center shrink-0">
                <CheckCircle className="w-4 h-4" />
              </div>
              <h3 className="font-['Archivo_Black',sans-serif] text-base font-black text-black dark:text-white uppercase">
                Work Readiness
              </h3>
            </div>
            <ul className="space-y-2">
              {additionalInfo.map((info) => (
                <li
                  key={info}
                  className="flex items-start gap-2 font-mono text-xs font-bold text-zinc-800 dark:text-zinc-200"
                >
                  <span className="text-[#0047ff] font-black shrink-0">✓</span>
                  <span>{info}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
