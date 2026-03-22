"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText, ArrowDown } from "lucide-react";
import Image from "next/image";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-5xl mx-auto w-full pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.p
              {...fade(0.1)}
              className="text-indigo-400 text-[0.78rem] tracking-[0.2em] uppercase font-semibold mb-5"
            >
              Software Engineer
            </motion.p>

            <motion.h1
              {...fade(0.2)}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.1] tracking-tight mb-6"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Zimo Si
              </span>
            </motion.h1>

            <motion.p
              {...fade(0.3)}
              className="text-white/50 text-[1.05rem] leading-relaxed max-w-xl mb-10"
            >
              M.Eng. CS @ Cornell Tech. I build distributed systems, backend infrastructure,
              and AI-powered applications — focused on correctness, scale, and clean engineering.
            </motion.p>

            <motion.div {...fade(0.4)} className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[0.82rem] font-semibold tracking-wide transition-all shadow-lg shadow-indigo-600/20"
              >
                <FileText size={15} /> Resume
              </a>
              <a
                href="https://github.com/zimosi" // TODO: update
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-white/10 text-white/70 text-[0.82rem] font-medium hover:border-white/25 hover:text-white transition-all"
              >
                <Github size={15} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/zimosi" // TODO: update
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-white/10 text-white/70 text-[0.82rem] font-medium hover:border-white/25 hover:text-white transition-all"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
              <a
                href="mailto:zs584@cornell.edu" // TODO: update
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-white/10 text-white/70 text-[0.82rem] font-medium hover:border-white/25 hover:text-white transition-all"
              >
                <Mail size={15} /> Email
              </a>
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="shrink-0"
          >
            <div className="relative w-52 h-52 lg:w-64 lg:h-64">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/30 to-violet-500/20 blur-xl scale-110" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden ring-1 ring-white/10">
                <Image
                  src="/photo.jpg"
                  alt="Zimo Si"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll nudge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
        >
          <span className="text-[0.6rem] tracking-[0.2em] uppercase">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
