"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mb-14"
        >
          <p className="text-indigo-400 text-[0.75rem] tracking-[0.2em] uppercase font-semibold mb-3">
            Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Things I&apos;ve built.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="group relative rounded-2xl border border-white/6 bg-white/[0.03] hover:bg-white/[0.055] p-7 flex flex-col transition-all duration-300 hover:border-indigo-500/20"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="flex items-start justify-between mb-4">
                <h3 className="text-white font-semibold text-[1.05rem] tracking-tight leading-snug">
                  {project.title}
                </h3>
                <div className="flex gap-3 shrink-0 ml-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-white transition-colors"
                    >
                      <Github size={17} />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-white transition-colors"
                    >
                      <ExternalLink size={17} />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-white/50 text-[0.875rem] leading-relaxed mb-5">
                {project.summary}
              </p>

              <ul className="space-y-2 mb-6 flex-1">
                {project.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-white/40 text-[0.82rem] leading-relaxed">
                    <span className="mt-[0.4rem] w-1 h-1 rounded-full bg-indigo-400/50 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 text-[0.68rem] font-medium border border-indigo-500/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
