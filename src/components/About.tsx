import { forwardRef } from "react";
import { Code2, Rocket, Briefcase, BookOpen } from "lucide-react";

interface AboutProps {
  darkMode: boolean;
}

const About = forwardRef<HTMLDivElement, AboutProps>(({ darkMode }, ref) => {
  return (
    <section
      ref={ref}
      id="about"
      className={`py-32 px-6 border-t-8 ${
        darkMode ? "border-cyan-400 bg-slate-900" : "border-orange-600 bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-5xl md:text-6xl font-black mb-16 ${
            darkMode ? "text-cyan-400" : "text-orange-600"
          }`}
        >
          {"<About />"}
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="about-left space-y-6">
            <div
              className={`p-8 border-4 ${
                darkMode
                  ? "border-emerald-400 bg-slate-950"
                  : "border-green-700 bg-stone-50"
              }`}
            >
              <h3
                className={`text-2xl font-black mb-4 flex items-center gap-3 ${
                  darkMode ? "text-emerald-400" : "text-green-700"
                }`}
              >
                <Code2 size={28} />
                The Journey
              </h3>
              <p
                className={`text-lg leading-relaxed ${
                  darkMode ? "text-slate-300" : "text-stone-700"
                }`}
              >
                My path started with <strong>C programming</strong> — terminal
                games, SDL2 graphics, and understanding systems from the ground
                up. This foundation taught me to think about{" "}
                <strong>algorithms, memory, and logic</strong> before
                abstractions.
              </p>
            </div>

            <div
              className={`p-8 border-4 ${
                darkMode
                  ? "border-cyan-400 bg-slate-950"
                  : "border-orange-600 bg-stone-50"
              }`}
            >
              <h3
                className={`text-2xl font-black mb-4 flex items-center gap-3 ${
                  darkMode ? "text-cyan-400" : "text-orange-600"
                }`}
              >
                <Rocket size={28} />
                Today
              </h3>
              <p
                className={`text-lg leading-relaxed ${
                  darkMode ? "text-slate-300" : "text-stone-700"
                }`}
              >
                I'm now building <strong>full-stack applications</strong> with
                Django REST APIs and React frontends. I focus on{" "}
                <strong>real, usable systems</strong> — not just learning
                theory, but creating products that solve actual problems.
              </p>
            </div>
          </div>

          <div className="about-right space-y-6">
            <div
              className={`p-8 border-4 ${
                darkMode
                  ? "border-violet-400 bg-slate-950"
                  : "border-purple-700 bg-stone-50"
              }`}
            >
              <h3
                className={`text-2xl font-black mb-4 flex items-center gap-3 ${
                  darkMode ? "text-violet-400" : "text-purple-700"
                }`}
              >
                <Briefcase size={28} />
                The Vision
              </h3>
              <p
                className={`text-lg leading-relaxed ${
                  darkMode ? "text-slate-300" : "text-stone-700"
                }`}
              >
                Co-founder of <strong>NEWERA</strong>, developing WellnessWear —
                a safety wearable for high-risk environments. I combine
                technical skills with
                <strong> entrepreneurial thinking</strong> and social impact
                awareness.
              </p>
            </div>

            <div
              className={`p-8 border-4 ${
                darkMode
                  ? "border-amber-400 bg-slate-950"
                  : "border-yellow-700 bg-stone-50"
              }`}
            >
              <h3
                className={`text-2xl font-black mb-4 flex items-center gap-3 ${
                  darkMode ? "text-amber-400" : "text-yellow-700"
                }`}
              >
                <BookOpen size={28} />
                Learning Style
              </h3>
              <p
                className={`text-lg leading-relaxed ${
                  darkMode ? "text-slate-300" : "text-stone-700"
                }`}
              >
                I believe in <strong>deep understanding over shortcuts</strong>.
                Step-by-step, incremental learning. Building projects to
                solidify concepts. I'm not just consuming knowledge — I'm{" "}
                <strong>applying it immediately</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default About;
