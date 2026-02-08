<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ryan - Full-Stack Developer Portfolio</title>
  
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- GSAP Core + ScrollTrigger -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  
  <!-- React & ReactDOM -->
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  
  <!-- Babel for JSX transformation -->
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  
  <style>
    /* Custom font imports for distinctive typography */
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Archivo+Black&family=Work+Sans:wght@400;700&display=swap');
    
    /* Apply custom fonts */
    body {
      font-family: 'Work Sans', system-ui, -apple-system, sans-serif;
    }
    
    h1, h2, h3, h4, h5, h6 {
      font-family: 'Archivo Black', sans-serif;
    }
    
    .font-mono {
      font-family: 'JetBrains Mono', monospace;
    }
    
    /* Smooth scroll behavior */
    html {
      scroll-behavior: smooth;
    }
    
    /* Custom scrollbar for dark mode aesthetic */
    ::-webkit-scrollbar {
      width: 12px;
    }
    
    ::-webkit-scrollbar-track {
      background: #0f172a;
    }
    
    ::-webkit-scrollbar-thumb {
      background: #22d3ee;
      border-radius: 0;
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background: #06b6d4;
    }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    const { useState, useEffect, useRef } = React;
    
    // Lucide icons as React components (simplified versions)
    const Moon = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    );
    
    const Sun = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    );
    
    const Github = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
      </svg>
    );
    
    const Linkedin = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    );
    
    const Mail = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
      </svg>
    );
    
    const ExternalLink = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
        <polyline points="15 3 21 3 21 9"></polyline>
        <line x1="10" y1="14" x2="21" y2="3"></line>
      </svg>
    );
    
    const Code2 = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    );
    
    const Briefcase = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
    );
    
    const BookOpen = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
      </svg>
    );
    
    const Rocket = ({ size = 24, ...props }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
      </svg>
    );

    function Portfolio() {
      const [darkMode, setDarkMode] = useState(false);
      const heroRef = useRef(null);
      const aboutRef = useRef(null);
      const projectsRef = useRef(null);
      const skillsRef = useRef(null);

      useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        
        if (!gsap || !ScrollTrigger) return;
        
        gsap.registerPlugin(ScrollTrigger);

        // Hero animation - staggered compile effect
        gsap.from('.hero-line', {
          opacity: 0,
          x: -100,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out'
        });

        gsap.from('.hero-accent', {
          scale: 0,
          rotation: -180,
          duration: 1.2,
          delay: 0.8,
          ease: 'elastic.out(1, 0.5)'
        });

        // About section - slide in from sides
        gsap.from('.about-left', {
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 70%',
          },
          x: -150,
          opacity: 0,
          duration: 1,
          ease: 'power2.out'
        });

        gsap.from('.about-right', {
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 70%',
          },
          x: 150,
          opacity: 0,
          duration: 1,
          ease: 'power2.out'
        });

        // Project cards - cascade effect
        gsap.from('.project-card', {
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top 60%',
          },
          y: 100,
          opacity: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power3.out'
        });

        // Skills - pop in
        gsap.from('.skill-badge', {
          scrollTrigger: {
            trigger: skillsRef.current,
            start: 'top 70%',
          },
          scale: 0,
          stagger: 0.05,
          duration: 0.5,
          ease: 'back.out(1.7)'
        });

      }, []);

      const toggleTheme = () => setDarkMode(!darkMode);

      const projects = [
        {
          title: "E-Commerce Platform API",
          tech: ["Django", "DRF", "PostgreSQL"],
          description: "Full-featured REST API with authentication, product management, and order processing. Built with scalability in mind.",
          category: "Backend",
          link: "#",
          github: "#"
        },
        {
          title: "Project Manager API",
          tech: ["Django", "Django REST Framework"],
          description: "Task management system with role-based permissions, real-time updates, and collaborative features.",
          category: "Backend",
          link: "#",
          github: "#"
        },
        {
          title: "Fitness Tracker API",
          tech: ["Django", "Python", "SQLite"],
          description: "Wellness tracking application backend with workout logging, progress analytics, and goal setting.",
          category: "Backend",
          link: "#",
          github: "#"
        },
        {
          title: "Music Player",
          tech: ["React", "TypeScript", "Tailwind"],
          description: "Interactive audio player with playlist management, visualizer effects, and responsive controls.",
          category: "Frontend",
          link: "#",
          github: "#"
        },
        {
          title: "Markdown Live Editor",
          tech: ["React", "TypeScript", "CSS"],
          description: "Real-time markdown preview editor with syntax highlighting and export functionality.",
          category: "Frontend",
          link: "#",
          github: "#"
        },
        {
          title: "Apex Landing Page",
          tech: ["React", "Tailwind", "GSAP"],
          description: "Modern product landing page with smooth animations and responsive design principles.",
          category: "Frontend",
          link: "#",
          github: "#"
        }
      ];

      const secondaryProjects = [
        {
          title: "Tic-Tac-Toe & Ludo",
          tech: ["C", "SDL2"],
          description: "Terminal and graphical games with PvP/PvE modes, demonstrating game logic and event handling."
        },
        {
          title: "WellnessWear (NEWERA)",
          tech: ["Concept", "Wearable Tech", "AI"],
          description: "Safety wearable startup focused on high-risk environments with mobile and AI integration."
        }
      ];

      const skills = {
        languages: ["C", "Python", "JavaScript", "TypeScript"],
        frontend: ["React", "HTML/CSS", "Tailwind CSS", "GSAP"],
        backend: ["Django", "Django REST Framework", "PostgreSQL", "SQLite"],
        tools: ["Git", "SDL2", "Huawei eNSP", "Scientific Computing"]
      };

      return (
        <div className={`min-h-screen transition-colors duration-300 ${
          darkMode 
            ? 'bg-slate-950 text-slate-100' 
            : 'bg-stone-50 text-stone-900'
        }`}>
          
          {/* Theme Toggle - Fixed */}
          <button
            onClick={toggleTheme}
            className={`fixed top-8 right-8 z-50 p-4 rounded-none border-4 transition-all duration-300 hover:scale-110 ${
              darkMode
                ? 'bg-slate-950 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950'
                : 'bg-stone-50 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50'
            }`}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>

          {/* Hero Section */}
          <section ref={heroRef} className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
            {/* Background accent */}
            <div className={`hero-accent absolute -top-20 -right-20 w-96 h-96 rounded-none border-8 opacity-10 ${
              darkMode ? 'border-cyan-400' : 'border-orange-600'
            }`} style={{ transform: 'rotate(15deg)' }}></div>
            
            <div className="max-w-5xl w-full">
              <div className="space-y-6">
                <div className="hero-line">
                  <p className={`font-mono text-sm tracking-wider ${
                    darkMode ? 'text-cyan-400' : 'text-orange-600'
                  }`}>
                    // STUDENT_DEVELOPER.init()
                  </p>
                </div>
                
                <div className="hero-line">
                  <h1 className={`text-7xl md:text-8xl font-black tracking-tight ${
                    darkMode ? 'text-slate-100' : 'text-stone-900'
                  }`}>
                    RYAN
                  </h1>
                </div>
                
                <div className="hero-line">
                  <h2 className={`text-3xl md:text-5xl font-bold ${
                    darkMode ? 'text-emerald-400' : 'text-green-700'
                  }`}>
                    Building the Future
                    <span className={`block mt-2 ${
                      darkMode ? 'text-slate-400' : 'text-stone-600'
                    }`}>
                      One Commit at a Time
                    </span>
                  </h2>
                </div>

                <div className="hero-line pt-6">
                  <p className={`text-xl md:text-2xl max-w-2xl leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-stone-700'
                  }`}>
                    Computer Science student evolving from <span className="font-mono font-bold">C games</span> to{' '}
                    <span className="font-mono font-bold">full-stack systems</span>. Passionate about building real solutions
                    with <span className={`font-bold ${darkMode ? 'text-cyan-400' : 'text-orange-600'}`}>Django</span>,{' '}
                    <span className={`font-bold ${darkMode ? 'text-emerald-400' : 'text-green-700'}`}>React</span>, and vision.
                  </p>
                </div>

                <div className="hero-line flex gap-4 pt-8">
                  <a
                    href="#projects"
                    className={`px-8 py-4 font-bold text-lg border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
                      darkMode
                        ? 'bg-cyan-400 text-slate-950 border-cyan-400 hover:bg-slate-950 hover:text-cyan-400'
                        : 'bg-orange-600 text-stone-50 border-orange-600 hover:bg-stone-50 hover:text-orange-600'
                    }`}
                  >
                    VIEW WORK
                  </a>
                  <a
                    href="#contact"
                    className={`px-8 py-4 font-bold text-lg border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
                      darkMode
                        ? 'border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950'
                        : 'border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50'
                    }`}
                  >
                    GET IN TOUCH
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section ref={aboutRef} id="about" className={`py-32 px-6 border-t-8 ${
            darkMode ? 'border-cyan-400 bg-slate-900' : 'border-orange-600 bg-white'
          }`}>
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-5xl md:text-6xl font-black mb-16 ${
                darkMode ? 'text-cyan-400' : 'text-orange-600'
              }`}>
                {'<About />'}
              </h2>

              <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="about-left space-y-6">
                  <div className={`p-8 border-4 ${
                    darkMode 
                      ? 'border-emerald-400 bg-slate-950' 
                      : 'border-green-700 bg-stone-50'
                  }`}>
                    <h3 className={`text-2xl font-black mb-4 flex items-center gap-3 ${
                      darkMode ? 'text-emerald-400' : 'text-green-700'
                    }`}>
                      <Code2 size={28} />
                      The Journey
                    </h3>
                    <p className={`text-lg leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-stone-700'
                    }`}>
                      My path started with <strong>C programming</strong> — terminal games, SDL2 graphics, 
                      and understanding systems from the ground up. This foundation taught me to think 
                      about <strong>algorithms, memory, and logic</strong> before abstractions.
                    </p>
                  </div>

                  <div className={`p-8 border-4 ${
                    darkMode 
                      ? 'border-cyan-400 bg-slate-950' 
                      : 'border-orange-600 bg-stone-50'
                  }`}>
                    <h3 className={`text-2xl font-black mb-4 flex items-center gap-3 ${
                      darkMode ? 'text-cyan-400' : 'text-orange-600'
                    }`}>
                      <Rocket size={28} />
                      Today
                    </h3>
                    <p className={`text-lg leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-stone-700'
                    }`}>
                      I'm now building <strong>full-stack applications</strong> with Django REST APIs 
                      and React frontends. I focus on <strong>real, usable systems</strong> — not just 
                      learning theory, but creating products that solve actual problems.
                    </p>
                  </div>
                </div>

                <div className="about-right space-y-6">
                  <div className={`p-8 border-4 ${
                    darkMode 
                      ? 'border-violet-400 bg-slate-950' 
                      : 'border-purple-700 bg-stone-50'
                  }`}>
                    <h3 className={`text-2xl font-black mb-4 flex items-center gap-3 ${
                      darkMode ? 'text-violet-400' : 'text-purple-700'
                    }`}>
                      <Briefcase size={28} />
                      The Vision
                    </h3>
                    <p className={`text-lg leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-stone-700'
                    }`}>
                      Co-founder of <strong>NEWERA</strong>, developing WellnessWear — a safety 
                      wearable for high-risk environments. I combine technical skills with 
                      <strong> entrepreneurial thinking</strong> and social impact awareness.
                    </p>
                  </div>

                  <div className={`p-8 border-4 ${
                    darkMode 
                      ? 'border-amber-400 bg-slate-950' 
                      : 'border-yellow-700 bg-stone-50'
                  }`}>
                    <h3 className={`text-2xl font-black mb-4 flex items-center gap-3 ${
                      darkMode ? 'text-amber-400' : 'text-yellow-700'
                    }`}>
                      <BookOpen size={28} />
                      Learning Style
                    </h3>
                    <p className={`text-lg leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-stone-700'
                    }`}>
                      I believe in <strong>deep understanding over shortcuts</strong>. Step-by-step, 
                      incremental learning. Building projects to solidify concepts. I'm not just consuming 
                      knowledge — I'm <strong>applying it immediately</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section ref={projectsRef} id="projects" className={`py-32 px-6 ${
            darkMode ? 'bg-slate-950' : 'bg-stone-50'
          }`}>
            <div className="max-w-7xl mx-auto">
              <h2 className={`text-5xl md:text-6xl font-black mb-8 ${
                darkMode ? 'text-cyan-400' : 'text-orange-600'
              }`}>
                {'<Projects />'}
              </h2>
              <p className={`text-xl mb-16 max-w-3xl ${
                darkMode ? 'text-slate-400' : 'text-stone-600'
              }`}>
                Featured work showcasing my evolution from backend APIs to interactive frontends
              </p>

              {/* Main Projects Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {projects.map((project, idx) => (
                  <div
                    key={idx}
                    className={`project-card group relative border-4 transition-all duration-300 hover:-translate-y-2 ${
                      darkMode
                        ? 'bg-slate-900 border-slate-700 hover:border-cyan-400'
                        : 'bg-white border-stone-300 hover:border-orange-600'
                    }`}
                  >
                    {/* Category Badge */}
                    <div className={`absolute -top-4 -right-4 px-4 py-2 font-mono font-bold text-sm border-4 ${
                      project.category === 'Backend'
                        ? darkMode
                          ? 'bg-emerald-400 text-slate-950 border-emerald-400'
                          : 'bg-green-700 text-white border-green-700'
                        : darkMode
                          ? 'bg-violet-400 text-slate-950 border-violet-400'
                          : 'bg-purple-700 text-white border-purple-700'
                    }`}>
                      {project.category}
                    </div>

                    <div className="p-8">
                      <h3 className={`text-2xl font-black mb-4 ${
                        darkMode ? 'text-slate-100' : 'text-stone-900'
                      }`}>
                        {project.title}
                      </h3>

                      <p className={`text-base mb-6 ${
                        darkMode ? 'text-slate-400' : 'text-stone-600'
                      }`}>
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, techIdx) => (
                          <span
                            key={techIdx}
                            className={`px-3 py-1 text-sm font-mono font-bold border-2 ${
                              darkMode
                                ? 'bg-slate-950 border-slate-600 text-slate-300'
                                : 'bg-stone-50 border-stone-400 text-stone-700'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-4">
                        <a
                          href={project.link}
                          className={`flex items-center gap-2 font-bold transition-colors ${
                            darkMode
                              ? 'text-cyan-400 hover:text-cyan-300'
                              : 'text-orange-600 hover:text-orange-700'
                          }`}
                        >
                          <ExternalLink size={18} />
                          Demo
                        </a>
                        <a
                          href={project.github}
                          className={`flex items-center gap-2 font-bold transition-colors ${
                            darkMode
                              ? 'text-emerald-400 hover:text-emerald-300'
                              : 'text-green-700 hover:text-green-800'
                          }`}
                        >
                          <Github size={18} />
                          Code
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Secondary Projects */}
              <div className={`border-t-4 pt-16 ${
                darkMode ? 'border-slate-800' : 'border-stone-300'
              }`}>
                <h3 className={`text-3xl font-black mb-8 ${
                  darkMode ? 'text-slate-300' : 'text-stone-700'
                }`}>
                  Early Work & Ventures
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {secondaryProjects.map((project, idx) => (
                    <div
                      key={idx}
                      className={`p-6 border-4 ${
                        darkMode
                          ? 'bg-slate-900 border-slate-700'
                          : 'bg-white border-stone-300'
                      }`}
                    >
                      <h4 className={`text-xl font-black mb-3 ${
                        darkMode ? 'text-slate-100' : 'text-stone-900'
                      }`}>
                        {project.title}
                      </h4>
                      <p className={`text-sm mb-4 ${
                        darkMode ? 'text-slate-400' : 'text-stone-600'
                      }`}>
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIdx) => (
                          <span
                            key={techIdx}
                            className={`px-2 py-1 text-xs font-mono border ${
                              darkMode
                                ? 'border-slate-600 text-slate-400'
                                : 'border-stone-400 text-stone-600'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section ref={skillsRef} className={`py-32 px-6 border-t-8 ${
            darkMode ? 'border-cyan-400 bg-slate-900' : 'border-orange-600 bg-white'
          }`}>
            <div className="max-w-6xl mx-auto">
              <h2 className={`text-5xl md:text-6xl font-black mb-16 ${
                darkMode ? 'text-cyan-400' : 'text-orange-600'
              }`}>
                {'<Skills />'}
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category} className="space-y-4">
                    <h3 className={`text-2xl font-black capitalize ${
                      darkMode ? 'text-slate-100' : 'text-stone-900'
                    }`}>
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {items.map((skill, idx) => (
                        <span
                          key={idx}
                          className={`skill-badge px-4 py-2 font-mono font-bold border-4 transition-transform hover:scale-110 ${
                            darkMode
                              ? 'bg-slate-950 border-cyan-400 text-cyan-400'
                              : 'bg-stone-50 border-orange-600 text-orange-600'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className={`py-32 px-6 ${
            darkMode ? 'bg-slate-950' : 'bg-stone-50'
          }`}>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className={`text-5xl md:text-6xl font-black mb-8 ${
                darkMode ? 'text-cyan-400' : 'text-orange-600'
              }`}>
                {'<Contact />'}
              </h2>
              
              <p className={`text-2xl mb-12 ${
                darkMode ? 'text-slate-300' : 'text-stone-700'
              }`}>
                Let's build something together.
              </p>

              <div className="flex flex-wrap justify-center gap-6">
                <a
                  href="mailto:ryan@example.com"
                  className={`flex items-center gap-3 px-8 py-4 text-lg font-bold border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
                    darkMode
                      ? 'bg-cyan-400 text-slate-950 border-cyan-400 hover:bg-slate-950 hover:text-cyan-400'
                      : 'bg-orange-600 text-stone-50 border-orange-600 hover:bg-stone-50 hover:text-orange-600'
                  }`}
                >
                  <Mail size={24} />
                  Email Me
                </a>
                
                <a
                  href="https://github.com/ryan"
                  className={`flex items-center gap-3 px-8 py-4 text-lg font-bold border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
                    darkMode
                      ? 'border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950'
                      : 'border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50'
                  }`}
                >
                  <Github size={24} />
                  GitHub
                </a>
                
                <a
                  href="https://linkedin.com/in/ryan"
                  className={`flex items-center gap-3 px-8 py-4 text-lg font-bold border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
                    darkMode
                      ? 'border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950'
                      : 'border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50'
                  }`}
                >
                  <Linkedin size={24} />
                  LinkedIn
                </a>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className={`py-12 px-6 border-t-8 ${
            darkMode ? 'border-cyan-400 bg-slate-900' : 'border-orange-600 bg-white'
          }`}>
            <div className="max-w-6xl mx-auto text-center">
              <p className={`font-mono ${
                darkMode ? 'text-slate-400' : 'text-stone-600'
              }`}>
                © 2026 Ryan • Built with React, TypeScript & GSAP
              </p>
            </div>
          </footer>
        </div>
      );
    }

    // Render the app
    ReactDOM.render(<Portfolio />, document.getElementById('root'));
  </script>
</body>
</html>