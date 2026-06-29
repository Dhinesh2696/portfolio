"use client";
import FadeIn from "@/components/ui/FadeIn";
import { siteData } from "@/lib/data";
import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section id="skills" className="py-16 md:py-28 px-5 sm:px-8 bg-white dark:bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-widest uppercase mb-3">Skills</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 md:mb-12 tracking-tight">Technologies I work with</h2>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {Object.entries(siteData.skills).map(([category, items], ci) => (
            <FadeIn key={category} delay={ci * 0.1}>
              <div className="bg-gray-50 dark:bg-[#13131f] rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-white/8 h-full">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-4 leading-tight">{category}</h3>
                <ul className="space-y-2.5">
                  {items.map((skill, si) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.08 + si * 0.05, duration: 0.35 }}
                      className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-slate-400 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 dark:bg-violet-500/60 group-hover:bg-violet-600 dark:group-hover:bg-violet-400 group-hover:scale-125 transition-all duration-200 shrink-0" />
                      <span className="group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-200 leading-tight">{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
