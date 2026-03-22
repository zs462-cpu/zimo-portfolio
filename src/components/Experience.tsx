"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/data/experience";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-28 px-6 bg-white/[0.02]">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mb-14"
        >
          <p className="text-indigo-400 text-[0.75rem] tracking-[0.2em] uppercase font-semibold mb-3">
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Where I&apos;ve worked.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-white/8 hidden lg:block" />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                className="lg:pl-10 relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-indigo-500 -translate-x-[3.5px] hidden lg:block ring-4 ring-[#0a0a0f]" />

                <div className="group rounded-2xl border border-white/6 bg-white/[0.03] hover:bg-white/[0.05] p-7 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                    <div>
                      <h3 className="text-white font-semibold text-[1.05rem] tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-indigo-400 text-[0.85rem] font-medium mt-0.5">
                        {item.company}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-white/35 text-[0.78rem]">{item.period}</span>
                      <p className="text-white/30 text-[0.73rem] mt-0.5">{item.location}</p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {item.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-white/55 text-[0.875rem] leading-relaxed">
                        <span className="mt-[0.45rem] w-1 h-1 rounded-full bg-indigo-500/60 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 text-[0.7rem] font-medium border border-indigo-500/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
