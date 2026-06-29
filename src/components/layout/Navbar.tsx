"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const links = ["About", "Experience", "Projects", "Skills", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { scrollY } = useScroll();

  const darkBg = useTransform(scrollY, [0, 60], ["rgba(13,13,20,0)", "rgba(13,13,20,0.92)"]);
  const lightBg = useTransform(scrollY, [0, 60], ["rgba(255,255,255,0)", "rgba(255,255,255,0.95)"]);
  const borderOpacity = useTransform(scrollY, [0, 60], [0, 1]);

  useEffect(() => {
    const handler = () => {
      const sections = links.map((l) => document.getElementById(l.toLowerCase()));
      const scrollPos = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.offsetTop <= scrollPos) { setActive(links[i]); return; }
      }
      setActive("");
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.header
      style={{ background: theme === "dark" ? darkBg : lightBg }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute bottom-0 left-0 right-0 h-px bg-black/10 dark:bg-white/10"
      />
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-base font-bold text-gray-900 dark:text-white tracking-tight"
        >
          DR<span className="text-violet-600 dark:text-violet-500">.</span>
        </motion.button>

        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden md:flex gap-8"
        >
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  active === link
                    ? "text-violet-600 dark:text-violet-400"
                    : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {link}
              </button>
            </li>
          ))}
        </motion.ul>

        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={toggle}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/8 transition-all duration-200"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </motion.button>

          {/* Mobile hamburger */}
          <button className="md:hidden flex flex-col gap-1.5 p-1 ml-1" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`block w-5 h-0.5 bg-gray-900 dark:bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-900 dark:bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-900 dark:bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      <motion.div
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0 }}
        className="md:hidden overflow-hidden border-b border-black/10 dark:border-white/10 bg-white dark:bg-[#0d0d14]"
      >
        <ul className="flex flex-col px-5 sm:px-8 py-4 gap-4">
          {links.map((link) => (
            <li key={link}>
              <button onClick={() => scrollTo(link)} className="text-sm font-medium text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                {link}
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.header>
  );
}
