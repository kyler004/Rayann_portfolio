import { useState, useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "./data/projects";
import { skills } from "./data/skills";

import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation - staggered compile effect
      gsap.from(".hero-line", {
        opacity: 0,
        x: -100,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".hero-accent", {
        scale: 0,
        rotation: -180,
        duration: 1.2,
        delay: 0.8,
        ease: "elastic.out(1, 0.5)",
      });

      // About section - slide in from sides
      gsap.from(".about-left", {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 70%",
        },
        x: -150,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      });

      gsap.from(".about-right", {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 70%",
        },
        x: 150,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      });

      // Project cards - cascade effect
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: projectsRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: "power2.out",
        immediateRender: false,
      });

      // Skills - pop in
      gsap.from(".skill-badge", {
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        scale: 0,
        stagger: 0.05,
        duration: 0.4,
        ease: "back.out(1.7)",
        immediateRender: false,
      });

      // Contact - slide in from sides
      gsap.from(".contact-form", {
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        x: -100,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        immediateRender: false,
      });

      gsap.from(".contact-image", {
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        x: 100,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out",
        immediateRender: false,
      });
    });

    return () => ctx.revert();
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);

  // projects imported from data/projects.ts

  // skills imported from data/skills.ts

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-stone-50 text-stone-900"
      }`}
    >
      <Navbar darkMode={darkMode} />

      {/* Theme Toggle - Fixed */}
      <button
        onClick={toggleTheme}
        className={`fixed top-8 right-8 z-50 p-4 rounded-none border-4 transition-all duration-300 hover:scale-110 ${
          darkMode
            ? "bg-slate-950 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
            : "bg-stone-50 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50"
        }`}
        aria-label="Toggle theme"
      >
        {darkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      <Hero ref={heroRef} darkMode={darkMode} />
      <About ref={aboutRef} darkMode={darkMode} />
      <Projects ref={projectsRef} darkMode={darkMode} projects={projects} />
      <Skills ref={skillsRef} darkMode={darkMode} skills={skills} />
      <Contact ref={contactRef} darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
};

export default Portfolio;
