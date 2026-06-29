"use client";
import FadeIn from "@/components/ui/FadeIn";
import { siteData } from "@/lib/data";
import { Mail, ArrowUpRight } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/SocialIcons";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-28 px-5 sm:px-8 bg-gray-50 dark:bg-[#0f0f1a]">
      <div className="max-w-xl mx-auto text-center">
        <FadeIn>
          <p className="text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-widest uppercase mb-3">Contact</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-5 tracking-tight">Get In Touch</h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 leading-relaxed mb-8">
            I&apos;m currently open to new opportunities. Whether you have a question, a project idea,
            or just want to say hi — my inbox is always open.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <a
            href={`mailto:${siteData.email}`}
            className="inline-flex items-center gap-2 px-7 py-3 bg-violet-600 text-white rounded-lg font-semibold hover:bg-violet-500 transition-colors duration-200 text-sm shadow-lg shadow-violet-200 dark:shadow-violet-900/30 mb-10"
          >
            <Mail size={15} />
            Say Hello
          </a>
        </FadeIn>

        <FadeIn delay={0.25}>
          <div className="flex justify-center gap-6 sm:gap-8">
            <a href={siteData.linkedin} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 text-sm text-gray-400 dark:text-slate-500 hover:text-gray-700 dark:hover:text-white transition-colors duration-200">
              <LinkedinIcon size={15} />
              LinkedIn
              <ArrowUpRight size={12} />
            </a>
            <a href={`mailto:${siteData.email}`}
              className="flex items-center gap-2 text-sm text-gray-400 dark:text-slate-500 hover:text-gray-700 dark:hover:text-white transition-colors duration-200">
              <Mail size={15} />
              Email
              <ArrowUpRight size={12} />
            </a>
          </div>
        </FadeIn>
      </div>

      <FadeIn delay={0.3}>
        <p className="text-center text-xs text-gray-300 dark:text-slate-700 mt-16">
          Designed &amp; built by {siteData.name} · {new Date().getFullYear()}
        </p>
      </FadeIn>
    </section>
  );
}
