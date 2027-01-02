import { Monitor, Server, Database, Wrench } from "lucide-react";
import { techStackGroups } from "../data";
import { TechLogo } from "./TechLogos";

const groupIcons = [Monitor, Server, Database, Wrench];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-white dark:bg-black transition-colors border-b-2 border-black dark:border-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] mb-3">
            03 • TECH STACK
          </span>
          <h2 className="font-['Archivo_Black',sans-serif] font-black text-3xl sm:text-4xl md:text-5xl text-black dark:text-white uppercase tracking-tight">
            TECH STACK &amp; EXPERTISE
          </h2>
          <p className="font-mono text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            Teknologi yang benar-benar digunakan dalam pengembangan proyek web, magang, dan layanan freelance.
          </p>
        </div>

        {/* 2x2 Structured Technology Groups (No Percentage Meters) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techStackGroups.map((group, idx) => {
            const Icon = groupIcons[idx] || Monitor;
            const isMain = group.tag === "Main Focus";

            return (
              <div
                key={group.number}
                className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 sm:p-7 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0047ff] transition-[transform,box-shadow] duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b-2 border-black dark:border-white">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 border-2 border-black flex items-center justify-center shrink-0 ${
                          isMain
                            ? "bg-[#0047ff] text-white"
                            : "bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-widest block">
                          {group.number}.
                        </span>
                        <h3 className="font-['Archivo_Black',sans-serif] text-base sm:text-lg font-black uppercase text-black dark:text-white leading-tight">
                          {group.title}
                        </h3>
                      </div>
                    </div>

                    {group.tag && (
                      <span
                        className={`shrink-0 px-2.5 py-0.5 font-mono text-[10px] font-black uppercase border border-black ${
                          isMain
                            ? "bg-[#0047ff] text-white"
                            : "bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white dark:border-white"
                        }`}
                      >
                        {group.tag}
                      </span>
                    )}
                  </div>

                  <p className="font-mono text-xs font-bold text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className={`inline-flex items-center gap-2 px-3 py-2 border-2 border-black dark:border-white font-mono text-xs font-black uppercase tracking-wide ${
                        isMain
                          ? "bg-zinc-50 dark:bg-zinc-800 text-black dark:text-white"
                          : "bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200"
                      }`}
                    >
                      <TechLogo name={tech} className="w-4 h-4 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
