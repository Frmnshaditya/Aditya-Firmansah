import { Building2, ArrowUpRight, MapPin, Users2 } from "lucide-react";
import { workExperiences, orgExperiences } from "../data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-white dark:bg-black transition-colors border-b-2 border-black dark:border-white"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-mono text-[11px] font-black uppercase tracking-widest px-3 py-1 border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] mb-3">
            05 • EXPERIENCE
          </span>
          <h2 className="font-['Archivo_Black',sans-serif] font-black text-3xl sm:text-4xl md:text-5xl text-black dark:text-white uppercase tracking-tight">
            MY PROFESSIONAL JOURNEY
          </h2>
          <p className="font-mono text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 mt-2">
            Pengalaman magang dan freelance di bidang Web Development diikuti pengalaman kerja pendukung.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-black dark:border-white ml-2 sm:ml-4 pl-6 sm:pl-10 space-y-8">
          {workExperiences.map((exp, idx) => {
            const isTechRole = exp.type === "Internship" || exp.type === "Freelance";

            return (
              <div key={`${exp.company}-${idx}`} className="relative">
                {/* Pin Node */}
                <div
                  className={`absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 border-2 border-black dark:border-white ${
                    isTechRole ? "bg-[#0047ff]" : "bg-white dark:bg-zinc-900"
                  }`}
                />

                {/* Card */}
                <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-5 sm:p-7 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0047ff] transition-[transform,box-shadow] duration-150">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4 pb-4 border-b-2 border-black dark:border-white">
                    <div>
                      {exp.type && (
                        <span
                          className={`inline-block mb-2 px-2 py-0.5 font-mono text-[10px] font-black uppercase border border-black ${
                            isTechRole
                              ? "bg-[#0047ff] text-white"
                              : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 dark:border-white"
                          }`}
                        >
                          {exp.type}
                        </span>
                      )}
                      <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg sm:text-xl text-black dark:text-white uppercase leading-snug">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs sm:text-sm font-bold text-[#0047ff] uppercase tracking-wider mt-0.5 flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 shrink-0" />
                        <span>{exp.company}</span>
                      </p>
                      {exp.organization && (
                        <p className="font-mono text-[11px] font-bold text-zinc-600 dark:text-zinc-300 mt-1 leading-snug">
                          {exp.organization}
                        </p>
                      )}
                      {exp.location && (
                        <p className="font-mono text-[11px] font-bold text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span>{exp.location}</span>
                        </p>
                      )}
                    </div>

                    <span className="inline-block self-start shrink-0 bg-black text-white dark:bg-white dark:text-black font-mono text-[11px] font-black px-3 py-1 border border-black uppercase tracking-wider">
                      {exp.period}
                    </span>
                  </div>

                  {/* Grouped Jobdesk (BQMI & LPMQ) */}
                  {exp.groups && exp.groups.length > 0 ? (
                    <div className="space-y-3 mb-5">
                      {exp.groups.map((group, gIdx) => (
                        <div
                          key={group.title}
                          className="p-4 bg-zinc-50 dark:bg-zinc-800/70 border-2 border-black dark:border-white"
                        >
                          <h4 className="font-['Archivo_Black',sans-serif] text-xs sm:text-sm font-black text-black dark:text-white uppercase mb-2">
                            <span className="text-[#0047ff] mr-1.5">{gIdx + 1}.</span>
                            {group.title}
                          </h4>
                          <ul className="space-y-1.5">
                            {group.points.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2 font-mono text-xs text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed"
                              >
                                <span className="text-[#0047ff] font-black shrink-0">▸</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-1.5 mb-5">
                      {exp.description.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 font-mono text-xs text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed"
                        >
                          <span className="text-[#0047ff] font-black shrink-0">▸</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Project Link if available */}
                  {exp.projectLink && (
                    <div className="mb-4 p-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-black dark:border-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="font-mono text-xs font-bold">
                        <span className="uppercase text-[10px] text-zinc-500 dark:text-zinc-400 block">
                          Live Project
                        </span>
                        <span className="text-black dark:text-white">{exp.projectLink.label}</span>
                      </div>
                      <a
                        href={exp.projectLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#0047ff] text-white border-2 border-black font-['Archivo_Black',sans-serif] text-[10px] font-black uppercase tracking-wider hover:bg-black transition-colors shrink-0"
                      >
                        <span>KUNJUNGI</span>
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                      </a>
                    </div>
                  )}

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/15 dark:border-white/15">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-black dark:border-white font-mono text-[10px] font-bold text-black dark:text-white uppercase"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Supporting Organizational Experience */}
        {orgExperiences.length > 0 && (
          <div className="mt-12 pt-10 border-t-2 border-black/20 dark:border-white/20">
            <h3 className="font-mono text-xs font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
              Organizational Experience
            </h3>
            {orgExperiences.map((org) => (
              <div
                key={org.organization}
                className="bg-zinc-50 dark:bg-zinc-900 border-2 border-black dark:border-white p-5 sm:p-6 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b-2 border-black dark:border-white">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-black dark:bg-white text-white dark:text-black border-2 border-black flex items-center justify-center shrink-0">
                      <Users2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-['Archivo_Black',sans-serif] text-base font-black uppercase text-black dark:text-white">
                        {org.role}
                      </h4>
                      <p className="font-mono text-xs font-bold text-[#0047ff] uppercase">
                        {org.organization}
                      </p>
                    </div>
                  </div>
                  <span className="self-start sm:self-auto px-2.5 py-0.5 bg-white dark:bg-zinc-800 border border-black dark:border-white font-mono text-[10px] font-black uppercase">
                    Organization
                  </span>
                </div>

                <ul className="space-y-1.5 mb-4">
                  {org.description.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 font-mono text-xs font-bold text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="text-[#0047ff] font-black shrink-0">▸</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {org.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 bg-white dark:bg-zinc-800 border border-black dark:border-white font-mono text-[10px] font-bold uppercase"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
