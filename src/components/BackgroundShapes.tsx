import { useEffect, useRef } from "react";
import gsap from "gsap";

interface BackgroundShapesProps {
  darkMode: boolean;
  variant: "hero" | "projects" | "skills" | "contact";
}

const BackgroundShapes: React.FC<BackgroundShapesProps> = ({
  darkMode,
  variant,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const shapes = containerRef.current.querySelectorAll(".bg-shape");

    const ctx = gsap.context(() => {
      shapes.forEach((shape, i) => {
        gsap.to(shape, {
          rotation: variant === "hero" ? 360 : gsap.utils.random(-15, 15),
          x: gsap.utils.random(-20, 20),
          y: gsap.utils.random(-20, 20),
          duration: gsap.utils.random(8, 15),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.5,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [variant]);

  const accentColor = darkMode
    ? "rgba(34, 211, 238, 0.1)"
    : "rgba(234, 88, 12, 0.1)";
  const secondaryColor = darkMode
    ? "rgba(52, 211, 153, 0.08)"
    : "rgba(22, 163, 74, 0.08)";

  const renderShapes = () => {
    switch (variant) {
      case "hero":
        return (
          <>
            {/* Large rotating triangles */}
            <svg
              className="bg-shape absolute -top-20 -left-20 w-64 h-64 opacity-60"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,10 90,90 10,90"
                fill="none"
                stroke={darkMode ? "#22d3ee" : "#ea580c"}
                strokeWidth="2"
              />
            </svg>
            <svg
              className="bg-shape absolute top-1/4 -right-16 w-48 h-48 opacity-40"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,10 90,90 10,90"
                fill="none"
                stroke={darkMode ? "#34d399" : "#16a34a"}
                strokeWidth="2"
              />
            </svg>
            <svg
              className="bg-shape absolute bottom-1/4 left-1/4 w-32 h-32 opacity-30"
              viewBox="0 0 100 100"
            >
              <rect
                x="20"
                y="20"
                width="60"
                height="60"
                fill="none"
                stroke={darkMode ? "#a78bfa" : "#7c3aed"}
                strokeWidth="2"
              />
            </svg>
            <svg
              className="bg-shape absolute -bottom-10 right-1/3 w-40 h-40 opacity-50"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,5 95,35 80,90 20,90 5,35"
                fill="none"
                stroke={darkMode ? "#22d3ee" : "#ea580c"}
                strokeWidth="1.5"
              />
            </svg>
          </>
        );

      case "projects":
        return (
          <>
            {/* Code bracket shapes */}
            <div
              className="bg-shape absolute top-10 left-10 text-6xl font-mono opacity-20"
              style={{ color: darkMode ? "#22d3ee" : "#ea580c" }}
            >
              {"</>"}
            </div>
            <div
              className="bg-shape absolute bottom-20 right-16 text-5xl font-mono opacity-15"
              style={{ color: darkMode ? "#34d399" : "#16a34a" }}
            >
              {"{ }"}
            </div>
            <svg
              className="bg-shape absolute top-1/3 right-10 w-24 h-24 opacity-20"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,10 90,90 10,90"
                fill={accentColor}
                stroke="none"
              />
            </svg>
            <svg
              className="bg-shape absolute bottom-1/4 left-1/4 w-16 h-16 opacity-25"
              viewBox="0 0 100 100"
            >
              <rect
                x="10"
                y="10"
                width="80"
                height="80"
                fill={secondaryColor}
              />
            </svg>
          </>
        );

      case "skills":
        return (
          <>
            {/* Hexagonal pattern */}
            <svg
              className="bg-shape absolute -top-10 -right-10 w-48 h-48 opacity-30"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                fill="none"
                stroke={darkMode ? "#22d3ee" : "#ea580c"}
                strokeWidth="1.5"
              />
            </svg>
            <svg
              className="bg-shape absolute top-1/2 -left-8 w-32 h-32 opacity-20"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                fill={accentColor}
              />
            </svg>
            <svg
              className="bg-shape absolute bottom-10 right-1/4 w-24 h-24 opacity-25"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                fill="none"
                stroke={darkMode ? "#a78bfa" : "#7c3aed"}
                strokeWidth="2"
              />
            </svg>
            <svg
              className="bg-shape absolute top-1/4 left-1/3 w-20 h-20 opacity-15"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                fill={secondaryColor}
              />
            </svg>
          </>
        );

      case "contact":
        return (
          <>
            {/* Corner triangles */}
            <svg
              className="bg-shape absolute -top-4 -left-4 w-32 h-32 opacity-40"
              viewBox="0 0 100 100"
            >
              <polygon points="0,0 100,0 0,100" fill={accentColor} />
            </svg>
            <svg
              className="bg-shape absolute -bottom-4 -right-4 w-32 h-32 opacity-40"
              viewBox="0 0 100 100"
            >
              <polygon points="100,0 100,100 0,100" fill={accentColor} />
            </svg>
            <svg
              className="bg-shape absolute top-1/2 right-10 w-16 h-16 opacity-20"
              viewBox="0 0 100 100"
            >
              <polygon
                points="50,10 90,90 10,90"
                fill="none"
                stroke={darkMode ? "#34d399" : "#16a34a"}
                strokeWidth="2"
              />
            </svg>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      {renderShapes()}
    </div>
  );
};

export default BackgroundShapes;
