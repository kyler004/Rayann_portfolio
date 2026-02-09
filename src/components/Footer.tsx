import React from "react";

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  return (
    <footer
      className={`py-12 px-6 border-t-8 ${
        darkMode ? "border-cyan-400 bg-slate-900" : "border-orange-600 bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto text-center">
        <p
          className={`font-mono ${
            darkMode ? "text-slate-400" : "text-stone-600"
          }`}
        >
          © 2026 Rayann • Built with React, TypeScript & GSAP
        </p>
      </div>
    </footer>
  );
};

export default Footer;
