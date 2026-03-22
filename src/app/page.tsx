import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />

      <footer className="py-8 px-6 text-center border-t border-white/5">
        <p className="text-white/20 text-[0.75rem]">
          © {new Date().getFullYear()} Zimo Si · Built with Next.js & Tailwind
        </p>
      </footer>
    </main>
  );
}
