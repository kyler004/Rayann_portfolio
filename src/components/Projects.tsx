import { forwardRef } from "react";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  tech: string[];
  description: string;
  category: string;
  link: string;
  github: string;
}

interface SecondaryProject {
  title: string;
  tech: string[];
  description: string;
}

interface ProjectsProps {
  darkMode: boolean;
  projects: Project[];
  secondaryProjects: SecondaryProject[];
}

const Projects = forwardRef<HTMLDivElement, ProjectsProps>(
  ({ darkMode, projects, secondaryProjects }, ref) => {
    return (
      <section
        ref={ref}
        id="projects"
        className={`py-32 px-6 ${darkMode ? "bg-slate-950" : "bg-stone-50"}`}
      >
        <div className="max-w-7xl mx-auto">
          <h2
            className={`text-5xl md:text-6xl font-black mb-8 ${
              darkMode ? "text-cyan-400" : "text-orange-600"
            }`}
          >
            {"<Projects />"}
          </h2>
          <p
            className={`text-xl mb-16 max-w-3xl ${
              darkMode ? "text-slate-400" : "text-stone-600"
            }`}
          >
            Featured work showcasing my evolution from backend APIs to
            interactive frontends
          </p>

          {/* Main Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`project-card group relative border-4 transition-all duration-300 hover:-translate-y-2 ${
                  darkMode
                    ? "bg-slate-900 border-slate-700 hover:border-cyan-400"
                    : "bg-white border-stone-300 hover:border-orange-600"
                }`}
              >
                {/* Category Badge */}
                <div
                  className={`absolute -top-4 -right-4 px-4 py-2 font-mono font-bold text-sm border-4 ${
                    project.category === "Backend"
                      ? darkMode
                        ? "bg-emerald-400 text-slate-950 border-emerald-400"
                        : "bg-green-700 text-white border-green-700"
                      : darkMode
                        ? "bg-violet-400 text-slate-950 border-violet-400"
                        : "bg-purple-700 text-white border-purple-700"
                  }`}
                >
                  {project.category}
                </div>

                <div className="p-8">
                  <h3
                    className={`text-2xl font-black mb-4 ${
                      darkMode ? "text-slate-100" : "text-stone-900"
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`text-base mb-6 ${
                      darkMode ? "text-slate-400" : "text-stone-600"
                    }`}
                  >
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className={`px-3 py-1 text-sm font-mono font-bold border-2 ${
                          darkMode
                            ? "bg-slate-950 border-slate-600 text-slate-300"
                            : "bg-stone-50 border-stone-400 text-stone-700"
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
                          ? "text-cyan-400 hover:text-cyan-300"
                          : "text-orange-600 hover:text-orange-700"
                      }`}
                    >
                      <ExternalLink size={18} />
                      Demo
                    </a>
                    <a
                      href={project.github}
                      className={`flex items-center gap-2 font-bold transition-colors ${
                        darkMode
                          ? "text-emerald-400 hover:text-emerald-300"
                          : "text-green-700 hover:text-green-800"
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
          <div
            className={`border-t-4 pt-16 ${
              darkMode ? "border-slate-800" : "border-stone-300"
            }`}
          >
            <h3
              className={`text-3xl font-black mb-8 ${
                darkMode ? "text-slate-300" : "text-stone-700"
              }`}
            >
              Early Work & Ventures
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {secondaryProjects.map((project, idx) => (
                <div
                  key={idx}
                  className={`p-6 border-4 ${
                    darkMode
                      ? "bg-slate-900 border-slate-700"
                      : "bg-white border-stone-300"
                  }`}
                >
                  <h4
                    className={`text-xl font-black mb-3 ${
                      darkMode ? "text-slate-100" : "text-stone-900"
                    }`}
                  >
                    {project.title}
                  </h4>
                  <p
                    className={`text-sm mb-4 ${
                      darkMode ? "text-slate-400" : "text-stone-600"
                    }`}
                  >
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className={`px-2 py-1 text-xs font-mono border ${
                          darkMode
                            ? "border-slate-600 text-slate-400"
                            : "border-stone-400 text-stone-600"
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
    );
  },
);

export default Projects;
