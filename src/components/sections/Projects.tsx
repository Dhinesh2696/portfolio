"use client";
import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";
import { siteData } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 bg-gray-50 dark:bg-[#0f0f1a]">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-widest uppercase mb-3">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 tracking-tight">Things I&apos;ve built</h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteData.projects.map((project, i) => (
            <FadeIn key={project.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -5, boxShadow: "0 12px 40px rgba(124,58,237,0.1)" }}
                transition={{ duration: 0.2 }}
                className="group bg-white dark:bg-[#13131f] border border-gray-200 dark:border-white/8 rounded-xl p-6 h-full flex flex-col hover:border-violet-300 dark:hover:border-violet-500/30 transition-colors duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-semibold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10 px-2.5 py-1 rounded-full border border-violet-200 dark:border-violet-500/20">
                    {project.domain}
                  </span>
                  <span className="text-xs font-bold text-gray-300 dark:text-slate-600">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-slate-500 leading-relaxed flex-1 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs font-medium text-gray-500 dark:text-slate-400 bg-gray-100 dark:bg-white/5 px-2 py-0.5 rounded-md border border-gray-200 dark:border-white/8">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
