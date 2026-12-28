import { useState } from "react";
import { Monitor, Cpu, Wrench, Sparkles, CheckCircle2, Layers } from "lucide-react";
import { arsenalSkills, skillsData } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"all" | "tech" | "ops">("all");

  const skillProficiencies = [
    { name: "React.js & Tailwind CSS", level: 90, category: "tech" },
    { name: "HTML5, CSS3 & JavaScript (ES6+)", level: 92, category: "tech" },
    { name: "UI/UX & Figma Prototyping", level: 85, category: "tech" },
    { name: "Daily & General Stock Opname (SO)", level: 95, category: "ops" },
    { name: "Sistem Informasi & Analisis Alur", level: 88, category: "tech" },
    { name: "Digital Administration & MS Office", level: 92, category: "ops" },
    { name: "Inventory Audit & Restock Planning", level: 90, category: "ops" },
    { name: "Discipline & SOP Compliance", level: 98, category: "ops" }
  ];

  const filteredProficiencies = skillProficiencies.filter((s) => {
    if (activeTab === "tech") return s.category === "tech";
    if (activeTab === "ops") return s.category === "ops";
    return true;
  });

  return (
    <section id="skills" className="py-20 sm:py-28 bg-white dark:bg-black transition-colors border-b-[3px] border-black dark:border-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <span className="inline-block bg-white dark:bg-zinc-900 text-black dark:text-white font-['Archivo_Black',sans-serif] font-black text-xs uppercase tracking-widest px-3.5 py-1 border-[2.5px] border-black dark:border-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]">
                SKILLS & TOOLSTACK
              </span>
            </motion.div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2">
              {[
                { id: "all", label: "SEMUA" },
                { id: "tech", label: "FRONTEND & IT" },
                { id: "ops", label: "STOCK OPNAME & OPS" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider border-2 border-black dark:border-white transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#0047ff] text-white shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff]"
                      : "bg-white dark:bg-zinc-900 text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Brutalist Arsenal Badges with Hover Springs */}
        <div className="flex flex-wrap gap-3 sm:gap-4 mb-14">
          {arsenalSkills.map((skill, idx) => {
            const isBlue = skill.color === "blue";
            const isBlack = skill.color === "black";
            const isWhite = skill.color === "white";

            let bgClass = "bg-white dark:bg-zinc-900 text-black dark:text-white";
            if (isBlue) bgClass = "bg-[#0047ff] text-white";
            if (isBlack) bgClass = "bg-black dark:bg-zinc-950 text-white";
            if (isWhite) bgClass = "bg-white text-black";

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{
                  scale: 1.08,
                  rotate: 0,
                  y: -5,
                  boxShadow: "6px 6px 0px #000"
                }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 sm:px-7 py-3.5 sm:py-4 border-[2.5px] border-black dark:border-white font-['Archivo_Black',sans-serif] font-black text-xs sm:text-sm md:text-base uppercase tracking-wider shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] cursor-pointer select-none transition-shadow ${bgClass} ${skill.rotation}`}
              >
                {skill.name}
              </motion.div>
            );
          })}
        </div>

        {/* Animated Proficiency Meters Grid */}
        <div className="mb-14 bg-zinc-50 dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff]">
          <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-black dark:border-white">
            <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg text-black dark:text-white uppercase flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#0047ff]" />
              <span>Skill Competency Meters</span>
            </h3>
            <span className="font-mono text-xs font-bold text-zinc-500 uppercase">Live Mastery Rates</span>
          </div>

          <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
            <AnimatePresence mode="popLayout">
              {filteredProficiencies.map((item, idx) => (
                <motion.div
                  key={item.name}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="space-y-1.5"
                >
                  <div className="flex justify-between items-center font-mono text-xs font-bold text-black dark:text-white uppercase">
                    <span>{item.name}</span>
                    <span className="text-[#0047ff] font-black">{item.level}%</span>
                  </div>
                  {/* Neo-brutalist custom meter bar */}
                  <div className="h-3.5 w-full bg-white dark:bg-zinc-800 border-2 border-black dark:border-white overflow-hidden p-0.5 shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 + idx * 0.05, ease: "easeOut" }}
                      className="h-full bg-[#0047ff] border-r-2 border-black"
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Full Skills Breakdown Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Tech & Digital Systems */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-zinc-50 dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff]"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-black dark:border-white">
              <div className="w-10 h-10 bg-[#0047ff] text-white border-2 border-black flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg text-black dark:text-white uppercase">
                  Technical & Digital Systems
                </h3>
                <p className="font-mono text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
                  Core toolstack, frameworks, and business ops
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {skillsData.technical.map((tech, idx) => (
                <motion.div
                  key={tech}
                  whileHover={{ scale: 1.03, x: 2 }}
                  className="flex items-center gap-2.5 p-3 bg-white dark:bg-zinc-800 border-2 border-black dark:border-white font-mono text-xs font-bold text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] cursor-default"
                >
                  <span className="text-[#0047ff] font-black text-sm">✓</span>
                  <span>{tech}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Professional & Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-zinc-50 dark:bg-zinc-900 border-[3px] border-black dark:border-white p-6 sm:p-8 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff]"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-black dark:border-white">
              <div className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black border-2 border-black flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-['Archivo_Black',sans-serif] font-black text-lg text-black dark:text-white uppercase">
                  Work Ethics & Competencies
                </h3>
                <p className="font-mono text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
                  Discipline, communication & operational agility
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {skillsData.soft.map((soft, idx) => (
                <motion.div
                  key={soft}
                  whileHover={{ scale: 1.03, x: 2 }}
                  className="flex items-center gap-2.5 p-3 bg-white dark:bg-zinc-800 border-2 border-black dark:border-white font-mono text-xs font-bold text-black dark:text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] cursor-default"
                >
                  <span className="text-[#0047ff] font-black text-sm">✓</span>
                  <span>{soft}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
