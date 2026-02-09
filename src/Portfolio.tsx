import { useState, useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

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
          start: "top 60%",
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      });

      // Skills - pop in
      gsap.from(".skill-badge", {
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 70%",
        },
        scale: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: "back.out(1.7)",
      });
    });

    return () => ctx.revert();
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);

  const projects = [
    {
      title: "E-Commerce Platform API",
      tech: ["Django", "DRF", "PostgreSQL"],
      description:
        "Full-featured REST API with authentication, product management, and order processing. Built with scalability in mind.",
      category: "Backend",
      link: "#",
      github: "#",
    },
    {
      title: "Project Manager API",
      tech: ["Django", "Django REST Framework"],
      description:
        "Task management system with role-based permissions, real-time updates, and collaborative features.",
      category: "Backend",
      link: "#",
      github: "#",
    },
    {
      title: "Fitness Tracker API",
      tech: ["Django", "Python", "SQLite"],
      description:
        "Wellness tracking application backend with workout logging, progress analytics, and goal setting.",
      category: "Backend",
      link: "#",
      github: "#",
    },
    {
      title: "Music Player",
      tech: ["React", "TypeScript", "Tailwind"],
      description:
        "Interactive audio player with playlist management, visualizer effects, and responsive controls.",
      category: "Frontend",
      link: "#",
      github: "#",
    },
    {
      title: "Markdown Live Editor",
      tech: ["React", "TypeScript", "CSS"],
      description:
        "Real-time markdown preview editor with syntax highlighting and export functionality.",
      category: "Frontend",
      link: "#",
      github: "#",
    },
    {
      title: "Apex Landing Page",
      tech: ["React", "Tailwind", "GSAP"],
      description:
        "Modern product landing page with smooth animations and responsive design principles.",
      category: "Frontend",
      link: "#",
      github: "#",
    },
  ];

  const secondaryProjects = [
    {
      title: "Tic-Tac-Toe & Ludo",
      tech: ["C", "SDL2"],
      description:
        "Terminal and graphical games with PvP/PvE modes, demonstrating game logic and event handling.",
    },
    {
      title: "WellnessWear (NEWERA)",
      tech: ["Concept", "Wearable Tech", "AI"],
      description:
        "Safety wearable startup focused on high-risk environments with mobile and AI integration.",
    },
  ];

  const skills = {
    languages: ["C", "Python", "JavaScript", "TypeScript"],
    frontend: ["React", "HTML/CSS", "Tailwind CSS", "GSAP"],
    backend: ["Django", "Django REST Framework", "PostgreSQL", "SQLite"],
    tools: ["Git", "SDL2", "Huawei eNSP", "Scientific Computing"],
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-stone-50 text-stone-900"
      }`}
    >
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
      <Projects
        ref={projectsRef}
        darkMode={darkMode}
        projects={projects}
        secondaryProjects={secondaryProjects}
      />
      <Skills ref={skillsRef} darkMode={darkMode} skills={skills} />
      <Contact darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
};

export default Portfolio;
