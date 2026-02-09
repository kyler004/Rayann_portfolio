export interface Project {
  title: string;
  tech: string[];
  description: string;
  category: string;
  link: string;
  github: string;
}

export const projects: Project[] = [
  {
    title: "Blog Platform API",
    tech: ["Python", "Django", "DRF"],
    description:
      "A production-ready Django REST Framework API for a blog platform featuring comprehensive authentication, email verification, password reset, and advanced blog post management features.",
    category: "Backend",
    link: "#",
    github: "https://github.com/kyler004/blog_platform",
  },
  {
    title: "E-Commerce Catalog API",
    tech: ["Python", "Django", "DRF"],
    description:
      "A robust backend API for an e-commerce platform that provides comprehensive management for product catalogs, including hierarchical categories.",
    category: "Backend",
    link: "#",
    github: "https://github.com/kyler004/E_commerce_catalog_api",
  },
  {
    title: "Markdown Live Editor",
    tech: ["TypeScript", "React", "Vite"],
    description:
      "A real-time markdown editor that includes a live preview feature.",
    category: "Frontend",
    link: "#",
    github: "https://github.com/kyler004/markdown-live-editor",
  },
  {
    title: "Developer Forum",
    tech: ["TypeScript"],
    description:
      "A modern, full-stack forum application designed specifically for developers to share knowledge, discuss various topics, and connect with each other.",
    category: "Full Stack",
    link: "#",
    github: "https://github.com/kyler004/forum",
  },
  {
    title: "React Tic-Tac-Toe",
    tech: ["JavaScript", "React"],
    description:
      "A tic-tac-toe game built with React that includes core game logic, win detection, score tracking, and a clean, modern design.",
    category: "Frontend",
    link: "#",
    github: "https://github.com/kyler004/tic-tac-toe-game-in-react",
  },
  {
    title: "Apex Portfolio",
    tech: ["TypeScript"],
    description: "A project focused on building a personal portfolio.",
    category: "Frontend",
    link: "#",
    github: "https://github.com/kyler004/apex-portfolio",
  },
];
