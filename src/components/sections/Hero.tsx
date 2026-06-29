"use client";
import { motion } from "framer-motion";
import { siteData } from "@/lib/data";
import { ArrowDown, Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/SocialIcons";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 relative overflow-hidden bg-white dark:bg-[#0d0d14]">
      {/* Glow — only visible in dark */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 dark:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(ellipse 60% 50% at 20% 40%, rgba(124,58,237,0.12) 0%, transparent 70%)" }}
      />
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="max-w-6xl mx-auto w-full pt-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-medium px-3 py-1.5 rounded-full mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
          Available for opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-white leading-[1.05] tracking-tight mb-4"
        >
          {siteData.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="text-2xl md:text-4xl font-semibold text-gray-500 dark:text-slate-400 leading-tight mb-6"
        >
          {siteData.role}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="text-base text-gray-500 dark:text-slate-500 max-w-lg leading-relaxed mb-10"
        >
          {siteData.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.44 }}
          className="flex flex-wrap gap-3 items-center"
        >
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-6 py-2.5 bg-violet-600 text-white rounded-lg text-sm font-semibold hover:bg-violet-500 transition-colors duration-200 shadow-lg shadow-violet-200 dark:shadow-violet-900/30"
          >
            Get in touch
          </button>
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-6 py-2.5 border border-gray-300 dark:border-white/15 text-gray-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:border-violet-400 hover:text-violet-600 dark:hover:border-violet-500/50 dark:hover:text-white transition-all duration-200"
          >
            View my work
          </button>

          <div className="flex gap-1 ml-1">
            <a href={siteData.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
              className="text-gray-400 dark:text-slate-500 hover:text-gray-700 dark:hover:text-white transition-colors duration-200 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5">
              <LinkedinIcon size={18} />
            </a>
            <a href={`mailto:${siteData.email}`} aria-label="Email"
              className="text-gray-400 dark:text-slate-500 hover:text-gray-700 dark:hover:text-white transition-colors duration-200 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5">
              <Mail size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 dark:text-slate-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
