import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";

interface ContactProps {
  darkMode: boolean;
}

const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  return (
    <section
      id="contact"
      className={`py-32 px-6 ${darkMode ? "bg-slate-950" : "bg-stone-50"}`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`text-5xl md:text-6xl font-black mb-8 ${
            darkMode ? "text-cyan-400" : "text-orange-600"
          }`}
        >
          {"<Contact />"}
        </h2>

        <p
          className={`text-2xl mb-12 ${
            darkMode ? "text-slate-300" : "text-stone-700"
          }`}
        >
          Let's build something together.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="mailto:Rayann@example.com"
            className={`flex items-center gap-3 px-8 py-4 text-lg font-bold border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
              darkMode
                ? "bg-cyan-400 text-slate-950 border-cyan-400 hover:bg-slate-950 hover:text-cyan-400"
                : "bg-orange-600 text-stone-50 border-orange-600 hover:bg-stone-50 hover:text-orange-600"
            }`}
          >
            <Mail size={24} />
            Email Me
          </a>

          <a
            href="https://github.com/Rayann"
            className={`flex items-center gap-3 px-8 py-4 text-lg font-bold border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
              darkMode
                ? "border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
                : "border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50"
            }`}
          >
            <Github size={24} />
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/Rayann"
            className={`flex items-center gap-3 px-8 py-4 text-lg font-bold border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
              darkMode
                ? "border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
                : "border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50"
            }`}
          >
            <Linkedin size={24} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
