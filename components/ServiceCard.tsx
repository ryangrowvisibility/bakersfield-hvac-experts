"use client";

import { useState } from "react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export default function ServiceCard({ icon, title, description, delay = 0 }: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ animationDelay: `${delay}ms` }}
      className="animate-fade-up-delay-1 rounded-xl p-6 cursor-default transition-all duration-200"
      role="article"
      aria-label={title}
    >
      <div
        className="transition-transform duration-200"
        style={{ transform: hovered ? "scale(1.03)" : "scale(1)" }}
      >
        <div
          className="w-11 h-11 rounded-lg flex items-center justify-center mb-4 transition-colors duration-200"
          style={{
            backgroundColor: hovered
              ? "oklch(0.72 0.16 78 / 0.18)"
              : "oklch(0.72 0.16 78 / 0.10)",
          }}
        >
          <div style={{ color: "oklch(0.72 0.16 78)" }}>{icon}</div>
        </div>
        <h3
          className="font-semibold text-lg mb-2 leading-snug"
          style={{
            fontFamily: "var(--font-display)",
            color: "oklch(0.95 0.005 240)",
            letterSpacing: "0.02em",
          }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "oklch(0.70 0.01 240)" }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
