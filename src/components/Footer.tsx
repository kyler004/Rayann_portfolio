import { useState, useEffect } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  const socialLinks = [
    { href: "mailto:Rayann@example.com", icon: Mail, label: "Email" },
    { href: "https://github.com/Rayann", icon: Github, label: "GitHub" },
    {
      href: "https://linkedin.com/in/Rayann",
      icon: Linkedin,
      label: "LinkedIn",
    },
  ];

  return (
    <>
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 left-8 z-50 p-4 border-4 transition-all duration-300 hover:scale-110 ${
          showBackToTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        } ${
          darkMode
            ? "bg-slate-950 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
            : "bg-stone-50 border-green-600 text-green-600 hover:bg-green-600 hover:text-stone-50"
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={24} />
      </button>

      <footer
        className={`py-16 px-6 border-t-8 ${
          darkMode
            ? "border-cyan-400 bg-slate-900"
            : "border-orange-600 bg-white"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                className={`font-black text-4xl inline-block mb-4 transition-colors ${
                  darkMode
                    ? "text-cyan-400 hover:text-cyan-300"
                    : "text-orange-600 hover:text-orange-700"
                }`}
              >
                {"<R />"}
              </a>
              <p
                className={`font-mono text-sm ${
                  darkMode ? "text-slate-400" : "text-stone-600"
                }`}
              >
                Building the future, one commit at a time.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h3
                className={`font-black text-lg mb-4 ${
                  darkMode ? "text-slate-100" : "text-stone-900"
                }`}
              >
                Navigation
              </h3>
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`font-mono text-sm transition-colors hover:translate-x-1 ${
                      darkMode
                        ? "text-slate-400 hover:text-cyan-400"
                        : "text-stone-600 hover:text-orange-600"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3
                className={`font-black text-lg mb-4 ${
                  darkMode ? "text-slate-100" : "text-stone-900"
                }`}
              >
                Connect
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`p-3 border-2 transition-all duration-300 hover:scale-110 ${
                      darkMode
                        ? "border-slate-600 text-slate-400 hover:border-cyan-400 hover:text-cyan-400"
                        : "border-stone-400 text-stone-600 hover:border-orange-600 hover:text-orange-600"
                    }`}
                    aria-label={link.label}
                  >
                    <link.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div
            className={`pt-8 border-t-2 border-dashed text-center ${
              darkMode ? "border-slate-700" : "border-stone-300"
            }`}
          >
            <p
              className={`font-mono text-sm ${
                darkMode ? "text-slate-500" : "text-stone-500"
              }`}
            >
              © 2026 Rayann • Built with React, TypeScript & GSAP
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
