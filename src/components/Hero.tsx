import { forwardRef } from "react";
import BackgroundShapes from "./BackgroundShapes";

interface HeroProps {
  darkMode: boolean;
}

const Hero = forwardRef<HTMLDivElement, HeroProps>(({ darkMode }, ref) => {
  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >
      <BackgroundShapes darkMode={darkMode} variant="hero" />

      {/* Background accent */}
      <div
        className={`hero-accent absolute -top-20 -right-20 w-96 h-96 rounded-none border-8 opacity-10 ${
          darkMode ? "border-cyan-400" : "border-orange-600"
        }`}
        style={{ transform: "rotate(15deg)" }}
      ></div>

      <div className="max-w-5xl w-full">
        <div className="space-y-6">
          <div className="hero-line">
            <p
              className={`font-mono text-sm tracking-wider ${
                darkMode ? "text-cyan-400" : "text-orange-600"
              }`}
            >
              // STUDENT_DEVELOPER.init()
            </p>
          </div>

          <div className="hero-line">
            <h1
              className={`text-7xl md:text-8xl font-black tracking-tight ${
                darkMode ? "text-slate-100" : "text-stone-900"
              }`}
            >
              Rayann
            </h1>
          </div>

          <div className="hero-line">
            <h2
              className={`text-3xl md:text-5xl font-bold ${
                darkMode ? "text-emerald-400" : "text-green-700"
              }`}
            >
              Building the Future
              <span
                className={`block mt-2 ${
                  darkMode ? "text-slate-400" : "text-stone-600"
                }`}
              >
                One Commit at a Time
              </span>
            </h2>
          </div>

          <div className="hero-line pt-6">
            <p
              className={`text-xl md:text-2xl max-w-2xl leading-relaxed ${
                darkMode ? "text-slate-300" : "text-stone-700"
              }`}
            >
              Computer Science student evolving from{" "}
              <span className="font-mono font-bold">C games</span> to{" "}
              <span className="font-mono font-bold">full-stack systems</span>.
              Passionate about building real solutions with{" "}
              <span
                className={`font-bold ${darkMode ? "text-cyan-400" : "text-orange-600"}`}
              >
                Django
              </span>
              ,{" "}
              <span
                className={`font-bold ${darkMode ? "text-emerald-400" : "text-green-700"}`}
              >
                React
              </span>
              , and vision.
            </p>
          </div>

          <div className="hero-line flex gap-4 pt-8">
            <a
              href="#projects"
              className={`px-8 py-4 font-bold text-lg border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
                darkMode
                  ? "bg-cyan-400 text-slate-950 border-cyan-400 hover:bg-slate-950 hover:text-cyan-400"
                  : "bg-orange-600 text-stone-50 border-orange-600 hover:bg-stone-50 hover:text-orange-600"
              }`}
            >
              VIEW WORK
            </a>
            <a
              href="#contact"
              className={`px-8 py-4 font-bold text-lg border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
                darkMode
                  ? "border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
                  : "border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50"
              }`}
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Hero;
