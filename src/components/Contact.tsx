"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Github, Linkedin, FileText } from "lucide-react";

const links = [
  {
    icon: <Mail size={18} />,
    label: "Email",
    value: "zs584@cornell.edu", // TODO: update
    href: "mailto:zs584@cornell.edu",
  },
  {
    icon: <Github size={18} />,
    label: "GitHub",
    value: "github.com/zimosi", // TODO: update
    href: "https://github.com/zimosi",
  },
  {
    icon: <Linkedin size={18} />,
    label: "LinkedIn",
    value: "linkedin.com/in/zimosi", // TODO: update
    href: "https://linkedin.com/in/zimosi",
  },
  {
    icon: <FileText size={18} />,
    label: "Resume",
    value: "View PDF",
    href: "/resume.pdf",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-28 px-6 bg-white/[0.02]">
      <div className="max-w-3xl mx-auto text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <p className="text-indigo-400 text-[0.75rem] tracking-[0.2em] uppercase font-semibold mb-3">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
            Let&apos;s connect.
          </h2>
          <p className="text-white/45 text-[0.97rem] leading-relaxed max-w-lg mx-auto mb-12">
            I&apos;m actively looking for full-time software engineering roles. If you&apos;re working on
            something interesting, I&apos;d love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="grid sm:grid-cols-2 gap-4"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/6 bg-white/[0.03] hover:bg-white/[0.06] hover:border-indigo-500/25 p-5 text-left transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500/25 transition-colors shrink-0">
                {link.icon}
              </div>
              <div>
                <p className="text-white/35 text-[0.7rem] uppercase tracking-[0.12em] font-semibold">
                  {link.label}
                </p>
                <p className="text-white/70 text-[0.85rem] group-hover:text-white transition-colors">
                  {link.value}
                </p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
