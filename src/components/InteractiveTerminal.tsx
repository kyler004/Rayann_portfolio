import { useState, useEffect, useRef } from "react";

interface InteractiveTerminalProps {
  darkMode: boolean;
}

interface TerminalLine {
  type: "command" | "output" | "prompt";
  text: string;
  isTyping?: boolean;
}

const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  darkMode,
}) => {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const commands: Record<string, string[]> = {
    help: [
      "Available commands:",
      "  about     - Learn about me",
      "  skills    - View my tech stack",
      "  contact   - Get my contact info",
      "  projects  - See my work",
      "  clear     - Clear terminal",
      "  joke      - Tell a dev joke",
    ],
    about: [
      "┌─────────────────────────────────┐",
      "│  RAYANN                         │",
      "│  CS Student & Full-Stack Dev    │",
      "├─────────────────────────────────┤",
      "│  Building the future,           │",
      "│  one commit at a time.          │",
      "│                                 │",
      "│  From C games to Django APIs    │",
      "│  and React frontends.           │",
      "└─────────────────────────────────┘",
    ],
    skills: [
      "Loading skills...",
      "",
      "▸ Languages: Python, TypeScript, JavaScript",
      "▸ Frontend:  React, Vite, UI/UX Design",
      "▸ Backend:   Django, Django REST Framework",
      "▸ Tools:     GitHub, Git, VS Code",
      "",
      "Skill level: ████████░░ 80%",
    ],
    contact: [
      "═══════════════════════════════════",
      "  📧  Rayann@example.com",
      "  🐙  github.com/Rayann",
      "  💼  linkedin.com/in/Rayann",
      "═══════════════════════════════════",
      "",
      "Let's build something awesome!",
    ],
    projects: [
      "Recent work:",
      "",
      "🔹 Blog Platform API    [Django/DRF]",
      "🔹 E-Commerce API       [Django/DRF]",
      "🔹 Markdown Editor      [React/TS]",
      "🔹 Forum Platform       [Full Stack]",
      "🔹 Tic-Tac-Toe Game     [JS/React]",
      "",
      "Run 'open projects' to view more →",
    ],
    joke: [getRandomJoke()],
    "open projects": ["Opening projects section..."],
    whoami: ["rayann@portfolio:~$ A passionate developer!"],
    pwd: ["/home/rayann/portfolio"],
    ls: ["about.md  projects/  skills.json  contact.txt"],
  };

  function getRandomJoke(): string {
    const jokes = [
      "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
      "A SQL query walks into a bar and sees two tables... 'Can I join you?'",
      "Why was the JavaScript developer sad? Because he didn't Node how to Express himself.",
      "There are only 10 types of people: those who understand binary and those who don't.",
      "// This code works. I have no idea why.",
      "git commit -m 'Fixed bug' // Narrator: He did not fix the bug.",
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  const typeOutput = async (outputLines: string[]) => {
    setIsTyping(true);

    for (const line of outputLines) {
      await new Promise((resolve) => setTimeout(resolve, 50));
      setLines((prev) => [...prev, { type: "output", text: line }]);
    }

    setIsTyping(false);
  };

  const handleCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    // Add command to history
    setLines((prev) => [...prev, { type: "command", text: `$ ${cmd}` }]);

    if (trimmedCmd === "clear") {
      setLines([]);
      return;
    }

    if (trimmedCmd === "open projects") {
      await typeOutput(commands["open projects"]);
      setTimeout(() => {
        document
          .querySelector("#projects")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 500);
      return;
    }

    const output = commands[trimmedCmd];
    if (output) {
      // Refresh joke for each call
      if (trimmedCmd === "joke") {
        await typeOutput([getRandomJoke()]);
      } else {
        await typeOutput(output);
      }
    } else {
      await typeOutput([
        `Command not found: ${cmd}`,
        "Type 'help' for available commands.",
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentInput.trim() && !isTyping) {
      handleCommand(currentInput);
      setCurrentInput("");
    }
  };

  // Initial boot sequence
  useEffect(() => {
    const bootSequence = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setLines([
        { type: "output", text: "┌──────────────────────────────────┐" },
        { type: "output", text: "│  RAYANN TERMINAL v1.0            │" },
        { type: "output", text: "│  Type 'help' for commands        │" },
        { type: "output", text: "└──────────────────────────────────┘" },
        { type: "output", text: "" },
      ]);
    };
    bootSequence();
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      onClick={focusInput}
      className={`w-full max-w-lg border-4 font-mono text-sm cursor-text ${
        darkMode
          ? "bg-slate-950 border-cyan-400"
          : "bg-slate-900 border-orange-600"
      }`}
    >
      {/* Terminal Header */}
      <div
        className={`flex items-center gap-2 px-4 py-2 border-b-2 ${
          darkMode
            ? "border-cyan-400 bg-slate-900"
            : "border-orange-600 bg-slate-800"
        }`}
      >
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-slate-400 text-xs ml-2">rayann@portfolio:~</span>
      </div>

      {/* Terminal Body */}
      <div
        ref={terminalRef}
        className="p-4 h-80 overflow-y-auto scrollbar-thin"
      >
        {lines.map((line, idx) => (
          <div
            key={idx}
            className={`${
              line.type === "command"
                ? darkMode
                  ? "text-cyan-400"
                  : "text-orange-400"
                : "text-slate-300"
            }`}
          >
            {line.text || "\u00A0"}
          </div>
        ))}

        {/* Input Line */}
        <form onSubmit={handleSubmit} className="flex items-center">
          <span className={darkMode ? "text-emerald-400" : "text-green-400"}>
            $&nbsp;
          </span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            disabled={isTyping}
            className={`flex-1 bg-transparent outline-none ${
              darkMode ? "text-slate-100" : "text-slate-200"
            } ${isTyping ? "opacity-50" : ""}`}
            autoFocus
          />
          <span
            className={`w-2 h-4 ml-1 animate-pulse ${
              darkMode ? "bg-cyan-400" : "bg-orange-400"
            }`}
          />
        </form>
      </div>
    </div>
  );
};

export default InteractiveTerminal;
