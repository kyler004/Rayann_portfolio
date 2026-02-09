# Portfolio: Rayann

A brutalist-style developer portfolio built with React, TypeScript, and GSAP.

## Technologies Used

- **Framework**: React + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP (GreenSock Animation Platform) + ScrollTrigger
- **Backgrounds**: Custom SVG polygon animations
- **Icons**: Lucide React

## Project Features

### 🎨 Brutalist Design

A high-contrast, bold design system featuring:

- Stark color palettes (Slate/Cyan for Dark Mode, Stone/Orange for Light Mode)
- Thick borders and mono-layered shadows
- Monospace typography for a developer-centric feel
- Responsive layout with mobile-first approach

### 🚀 Performance & Animations

- **GSAP ScrollTrigger**: Scroll-driven animations for text reveals and element staggering.
- **Polygon Backgrounds**: Section-specific floating geometric shapes (`Hero`, `Projects`, `Skills`, `Contact`).
- **Smooth Scrolling**: Custom navbar with active state tracking and smooth anchor navigation.

### 💻 Interactive Terminal

The contact section features a fully functional interactive terminal component:

- **Typing Animations**: Simulates real-time text output.
- **Command History**: Tracks user inputs.
- **Easter Eggs**: Try `joke` or `whoami`!

#### Available Terminal Commands

| Command         | Description                            |
| --------------- | -------------------------------------- |
| `help`          | Lists all available commands           |
| `about`         | Displays a summary about me            |
| `skills`        | Shows tech stack with progress bars    |
| `contact`       | Prints ASCII art contact card          |
| `projects`      | Lists recent projects                  |
| `open projects` | Smooth scrolls to the Projects section |
| `joke`          | Tells a random developer joke 🐛       |
| `clear`         | Clears the terminal screen             |
| `whoami`        | "root" user check                      |
| `ls`, `pwd`     | Filesystem navigation simulation       |

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/Rayann/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run development server**

   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Structure

- `src/components/`: Reusable UI components (`Hero`, `Projects`, `Terminal`, etc.)
- `src/data/`: Structured data files for projects and skills
- `src/hooks/`: Custom React hooks
- `public/`: Static assets (images, fonts)

---

© 2026 Rayann • Built with ❤️ and `code`
