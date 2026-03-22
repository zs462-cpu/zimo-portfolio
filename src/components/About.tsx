"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const interests = [
  "Distributed Systems",
  "Backend Infrastructure",
  "Cloud-Native Architecture",
  "AI Application Engineering",
  "Event-Driven Systems",
  "Observability & Reliability",
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <p className="text-indigo-400 text-[0.75rem] tracking-[0.2em] uppercase font-semibold mb-3">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-12">
            Building things that scale.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="space-y-5 text-white/60 leading-relaxed text-[0.97rem]"
          >
            <p>
              I&apos;m a Master&apos;s student in Computer Science at Cornell Tech, with a B.S. in
              Computer Science and Data Science from the University of Michigan. I care deeply about
              building software that is correct, observable, and built to last.
            </p>
            <p>
              My experience spans systems programming in C, distributed coordination with gRPC,
              LLM-powered applications with RAG, and full-stack product engineering deployed on AWS.
              I&apos;ve worked across backend infrastructure, real-time data pipelines, and AI application layers.
            </p>
            <p>
              I&apos;m currently seeking full-time software engineering roles in backend engineering,
              distributed systems, cloud infrastructure, and AI/ML systems — where I can contribute
              to technically ambitious teams building real-world impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          >
            <p className="text-white/40 text-[0.75rem] tracking-[0.15em] uppercase font-semibold mb-5">
              Currently interested in
            </p>
            <ul className="space-y-2.5">
              {interests.map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/70 text-[0.9rem]">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
