import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? darkMode
            ? "bg-slate-950/95 backdrop-blur-sm border-b-4 border-cyan-400"
            : "bg-stone-50/95 backdrop-blur-sm border-b-4 border-orange-600"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`font-black text-2xl transition-colors ${
              darkMode
                ? "text-cyan-400 hover:text-cyan-300"
                : "text-orange-600 hover:text-orange-700"
            }`}
          >
            {"<R />"}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`font-mono font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:translate-y-[-2px] ${
                  darkMode
                    ? "text-slate-300 hover:text-cyan-400"
                    : "text-stone-600 hover:text-orange-600"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 border-2 transition-colors ${
              darkMode
                ? "border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
                : "border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-stone-50"
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? "max-h-64 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`font-mono font-bold text-lg uppercase tracking-wider py-2 border-l-4 pl-4 transition-all ${
                  darkMode
                    ? "text-slate-300 border-slate-700 hover:text-cyan-400 hover:border-cyan-400"
                    : "text-stone-600 border-stone-300 hover:text-orange-600 hover:border-orange-600"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
