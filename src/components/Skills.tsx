"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Server, Cloud, Database, Cpu, Activity } from "lucide-react";
import { skills } from "@/data/skills";

const iconMap: Record<string, React.ReactNode> = {
  code: <Code2 size={18} />,
  server: <Server size={18} />,
  cloud: <Cloud size={18} />,
  database: <Database size={18} />,
  cpu: <Cpu size={18} />,
  activity: <Activity size={18} />,
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-28 px-6 bg-white/[0.02]">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mb-14"
        >
          <p className="text-indigo-400 text-[0.75rem] tracking-[0.2em] uppercase font-semibold mb-3">
            Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            What I work with.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 + i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="rounded-2xl border border-white/6 bg-white/[0.03] p-6 hover:border-indigo-500/20 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center text-indigo-400">
                  {iconMap[group.icon]}
                </div>
                <h3 className="text-white/80 font-semibold text-[0.88rem] tracking-tight">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-white/5 text-white/55 text-[0.72rem] border border-white/6 hover:text-white/80 hover:border-white/15 transition-colors cursor-default"
                  >
                    {item}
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
