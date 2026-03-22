"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const education = [
  {
    school: "Cornell University — Cornell Tech",
    degree: "M.Eng. in Computer Science",
    period: "2024 – 2025",
    location: "New York, NY",
    courses: [
      "Machine Learning Engineering",
      "Distributed Computing",
      "Cloud & Infrastructure",
      "Product Studio",
    ],
  },
  {
    school: "University of Michigan",
    degree: "B.S. in Computer Science & Data Science",
    period: "2020 – 2024",
    location: "Ann Arbor, MI",
    courses: [
      "Operating Systems",
      "Database Management",
      "Web Systems",
      "Data Structures & Algorithms",
      "Computer Networks",
      "Machine Learning",
    ],
  },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="py-28 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mb-14"
        >
          <p className="text-indigo-400 text-[0.75rem] tracking-[0.2em] uppercase font-semibold mb-3">
            Education
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Where I studied.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="rounded-2xl border border-white/6 bg-white/[0.03] p-7 hover:border-indigo-500/20 transition-colors duration-300"
            >
              <div className="mb-5">
                <h3 className="text-white font-semibold text-[1rem] tracking-tight leading-snug mb-1">
                  {edu.school}
                </h3>
                <p className="text-indigo-400 text-[0.85rem] font-medium">{edu.degree}</p>
                <div className="flex gap-3 mt-2">
                  <span className="text-white/30 text-[0.75rem]">{edu.period}</span>
                  <span className="text-white/20 text-[0.75rem]">·</span>
                  <span className="text-white/30 text-[0.75rem]">{edu.location}</span>
                </div>
              </div>

              <div>
                <p className="text-white/30 text-[0.68rem] uppercase tracking-[0.15em] font-semibold mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.courses.map((c) => (
                    <span
                      key={c}
                      className="px-2.5 py-1 rounded-md bg-white/5 text-white/50 text-[0.72rem] border border-white/6"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
