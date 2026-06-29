"use client";
import FadeIn from "@/components/ui/FadeIn";
import { siteData } from "@/lib/data";
import { MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-28 px-5 sm:px-8 bg-gray-50 dark:bg-[#0f0f1a]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <FadeIn>
            <p className="text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-widest uppercase mb-3">About me</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-5 tracking-tight">Who I am</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base mb-5">{siteData.about}</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-slate-600">
              <MapPin size={13} />
              <span>{siteData.location}</span>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.15} direction="left">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Years Experience", value: "7+" },
              { label: "Apps Shipped", value: "10+" },
              { label: "Platforms", value: "iOS & Android" },
              { label: "Domains", value: "Health · Finance · Food" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white dark:bg-[#13131f] rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-white/8 hover:border-violet-300 dark:hover:border-violet-500/30 transition-all duration-300"
              >
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1 leading-tight">{stat.value}</p>
                <p className="text-xs text-gray-400 dark:text-slate-500 uppercase tracking-wide font-medium leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
