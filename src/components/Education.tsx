import { GraduationCap, CheckCircle } from "lucide-react";
import { educationList } from "../data";

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 bg-zinc-50 dark:bg-zinc-950 transition-colors border-b-2 border-black dark:border-white"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] mb-3">
            06 • EDUCATION
          </span>
          <h2 className="font-['Archivo_Black',sans-serif] font-black text-3xl sm:text-4xl md:text-5xl text-black dark:text-white uppercase tracking-tight">
            ACADEMIC BACKGROUND
          </h2>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {educationList.map((edu) => (
            <div
              key={edu.school}
              className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0047ff] flex flex-col justify-between transition-[transform,box-shadow] duration-150"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b-2 border-black dark:border-white">
                  <div className="w-10 h-10 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="bg-black text-white dark:bg-white dark:text-black font-mono text-[11px] font-black px-2.5 py-1 border border-black uppercase tracking-wider">
                    {edu.period}
                  </span>
                </div>

                <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg sm:text-xl text-black dark:text-white uppercase mb-1">
                  {edu.school}
                </h3>
                <p className="font-mono text-xs font-bold text-[#0047ff] uppercase tracking-wider mb-3">
                  {edu.degree}
                </p>

                {edu.details && (
                  <p className="font-mono text-xs text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed mb-4">
                    {edu.details}
                  </p>
                )}

                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-black/15 dark:border-white/15">
                    <p className="font-mono text-[10px] font-black uppercase tracking-wider text-black dark:text-white mb-2">
                      Relevant Coursework:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white text-[10px] font-mono font-bold text-black dark:text-white"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3 border-t-2 border-black dark:border-white flex items-center justify-between font-mono text-[10px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-[#0047ff]" />
                  {edu.statusBadge || "Verified"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
