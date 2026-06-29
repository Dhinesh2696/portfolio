"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";
import { siteData } from "@/lib/data";

export default function Experience() {
  const [selected, setSelected] = useState(0);
  const exp = siteData.experience;

  return (
    <section id="experience" className="py-28 px-6 bg-white dark:bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-widest uppercase mb-3">Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 tracking-tight">Where I&apos;ve worked</h2>
        </FadeIn>

        <div className="flex flex-col md:flex-row gap-8">
          <FadeIn delay={0.1}>
            <div className="flex md:flex-col gap-0 overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l-2 border-gray-200 dark:border-white/10 min-w-fit">
              {exp.map((e, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(i)}
                  className={`px-5 py-3 text-sm text-left whitespace-nowrap font-medium transition-all duration-200 border-b-2 md:border-b-0 md:border-l-2 -mb-px md:-mb-0 md:-ml-px ${
                    selected === i
                      ? "text-violet-600 dark:text-violet-400 border-violet-500 bg-violet-50 dark:bg-violet-500/8"
                      : "text-gray-500 dark:text-slate-500 border-transparent hover:text-gray-900 dark:hover:text-slate-200 hover:bg-gray-50 dark:hover:bg-white/5"
                  }`}
                >
                  {e.company}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Fixed alignment: max-w keeps text from stretching edge to edge */}
          <div className="flex-1 min-h-52 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  {exp[selected].role}{" "}
                  <span className="text-violet-600 dark:text-violet-400">@ {exp[selected].company}</span>
                </h3>
                <p className="text-sm text-gray-400 dark:text-slate-500 font-medium mb-6">
                  {exp[selected].period} · {exp[selected].location}
                </p>
                <ul className="space-y-3">
                  {exp[selected].points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-gray-600 dark:text-slate-400 text-sm leading-relaxed">
                      <span className="text-violet-500 mt-1 shrink-0">▸</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <FadeIn delay={0.2} className="mt-20">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Education</h3>
          <div className="space-y-4">
            {siteData.education.map((edu, i) => (
              <div key={i} className="bg-gray-50 dark:bg-[#13131f] border border-gray-200 dark:border-white/8 rounded-xl p-6">
                <div className="flex flex-wrap justify-between gap-2 mb-1">
                  <p className="font-semibold text-gray-900 dark:text-white">{edu.degree}</p>
                  <p className="text-sm text-gray-400 dark:text-slate-500 font-medium">{edu.period}</p>
                </div>
                <p className="text-sm text-violet-600 dark:text-violet-400 font-medium">{edu.institution}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
