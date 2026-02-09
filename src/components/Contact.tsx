import { useState, forwardRef } from "react";
import { Send, Mail, Github, Linkedin } from "lucide-react";
import BackgroundShapes from "./BackgroundShapes";

interface ContactProps {
  darkMode: boolean;
}

const Contact = forwardRef<HTMLDivElement, ContactProps>(
  ({ darkMode }, ref) => {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      message: "",
    });

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log("Form submitted:", formData);
      alert("Message sent! (Demo only)");
      setFormData({ name: "", email: "", message: "" });
    };

    return (
      <section
        ref={ref}
        id="contact"
        className={`py-32 px-6 relative overflow-hidden ${darkMode ? "bg-slate-950" : "bg-stone-50"}`}
      >
        <BackgroundShapes darkMode={darkMode} variant="contact" />
        <div className="max-w-6xl mx-auto relative z-10">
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

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Contact Form */}
            <div
              className={`contact-form p-8 border-4 ${
                darkMode
                  ? "bg-slate-900 border-cyan-400"
                  : "bg-white border-orange-600"
              }`}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className={`block font-mono font-bold mb-2 ${
                      darkMode ? "text-cyan-400" : "text-orange-600"
                    }`}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 border-4 font-mono focus:outline-none transition-colors ${
                      darkMode
                        ? "bg-slate-950 border-slate-600 text-slate-100 focus:border-cyan-400"
                        : "bg-stone-50 border-stone-300 text-stone-900 focus:border-orange-600"
                    }`}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className={`block font-mono font-bold mb-2 ${
                      darkMode ? "text-cyan-400" : "text-orange-600"
                    }`}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 border-4 font-mono focus:outline-none transition-colors ${
                      darkMode
                        ? "bg-slate-950 border-slate-600 text-slate-100 focus:border-cyan-400"
                        : "bg-stone-50 border-stone-300 text-stone-900 focus:border-orange-600"
                    }`}
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className={`block font-mono font-bold mb-2 ${
                      darkMode ? "text-cyan-400" : "text-orange-600"
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={`w-full px-4 py-3 border-4 font-mono focus:outline-none transition-colors resize-none ${
                      darkMode
                        ? "bg-slate-950 border-slate-600 text-slate-100 focus:border-cyan-400"
                        : "bg-stone-50 border-stone-300 text-stone-900 focus:border-orange-600"
                    }`}
                    placeholder="Your message..."
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full flex items-center justify-center gap-3 px-8 py-4 text-lg font-bold border-4 transition-all duration-300 hover:translate-x-2 hover:translate-y-2 ${
                    darkMode
                      ? "bg-cyan-400 text-slate-950 border-cyan-400 hover:bg-slate-950 hover:text-cyan-400"
                      : "bg-orange-600 text-stone-50 border-orange-600 hover:bg-stone-50 hover:text-orange-600"
                  }`}
                >
                  <Send size={20} />
                  Send Message
                </button>
              </form>

              {/* Social Links */}
              <div className="flex flex-wrap justify-center gap-4 mt-8 pt-8 border-t-2 border-dashed">
                <a
                  href="mailto:Rayann@example.com"
                  className={`flex items-center gap-2 px-4 py-2 font-bold border-2 transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? "border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
                      : "border-stone-400 text-stone-600 hover:border-orange-600 hover:text-orange-600"
                  }`}
                >
                  <Mail size={18} />
                  Email
                </a>
                <a
                  href="https://github.com/Rayann"
                  className={`flex items-center gap-2 px-4 py-2 font-bold border-2 transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? "border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
                      : "border-stone-400 text-stone-600 hover:border-orange-600 hover:text-orange-600"
                  }`}
                >
                  <Github size={18} />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/Rayann"
                  className={`flex items-center gap-2 px-4 py-2 font-bold border-2 transition-all duration-300 hover:scale-105 ${
                    darkMode
                      ? "border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
                      : "border-stone-400 text-stone-600 hover:border-orange-600 hover:text-orange-600"
                  }`}
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Image */}
            <div className="contact-image flex justify-center">
              <div
                className={`relative p-4 border-4 ${
                  darkMode ? "border-cyan-400" : "border-orange-600"
                }`}
              >
                <img
                  src="/developer.webp"
                  alt="Developer illustration"
                  className="w-full max-w-md h-auto object-contain"
                />
                <div
                  className={`absolute -bottom-4 -right-4 w-full h-full border-4 -z-10 ${
                    darkMode ? "border-emerald-400" : "border-green-600"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
);

export default Contact;
