import { forwardRef } from "react";
import type { SkillsData } from "../data/skills";
import BackgroundShapes from "./BackgroundShapes";

interface SkillsProps {
  darkMode: boolean;
  skills: SkillsData;
}

const Skills = forwardRef<HTMLDivElement, SkillsProps>(
  ({ darkMode, skills }, ref) => {
    const getCategoryStyles = (category: string) => {
      switch (category) {
        case "languages":
          return darkMode
            ? "bg-slate-950 border-cyan-400 text-cyan-400"
            : "bg-stone-50 border-cyan-600 text-cyan-700";
        case "frontend":
          return darkMode
            ? "bg-slate-950 border-blue-400 text-blue-400"
            : "bg-stone-50 border-blue-600 text-blue-700";
        case "backend":
          return darkMode
            ? "bg-slate-950 border-emerald-400 text-emerald-400"
            : "bg-stone-50 border-green-600 text-green-700";
        case "tools":
          return darkMode
            ? "bg-slate-950 border-violet-400 text-violet-400"
            : "bg-stone-50 border-purple-600 text-purple-700";
        default:
          return darkMode
            ? "bg-slate-950 border-orange-400 text-orange-400"
            : "bg-stone-50 border-orange-600 text-orange-700";
      }
    };

    return (
      <section
        ref={ref}
        className={`py-32 px-6 border-t-8 relative overflow-hidden ${
          darkMode
            ? "border-cyan-400 bg-slate-900"
            : "border-orange-600 bg-white"
        }`}
      >
        <BackgroundShapes darkMode={darkMode} variant="skills" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2
            className={`text-5xl md:text-6xl font-black mb-16 ${
              darkMode ? "text-cyan-400" : "text-orange-600"
            }`}
          >
            {"<Skills />"}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(Object.entries(skills) as [string, string[]][]).map(
              ([category, items]) => (
                <div key={category} className="space-y-4">
                  <h3
                    className={`text-2xl font-black capitalize ${
                      darkMode ? "text-slate-100" : "text-stone-900"
                    }`}
                  >
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {items.map((skill, idx) => (
                      <span
                        key={idx}
                        className={`skill-badge px-4 py-2 font-mono font-bold border-4 transition-transform hover:scale-110 ${getCategoryStyles(category)}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    );
  },
);

export default Skills;
