"use client";

import { useEffect, useRef, useState } from "react";

const text = "Knowledge becomes clarity";

export default function VariableFont() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="demo" className="bg-[#1a1010] py-24 px-6 md:px-12 text-center">
      <p className="font-['JetBrains_Mono'] text-xs tracking-[0.2em] uppercase text-[#C8102E] mb-4">
        // Move your cursor over the text
      </p>
      
      <div
        ref={containerRef}
        className="flex flex-wrap justify-center gap-1 text-5xl md:text-7xl font-normal leading-tight select-none"
        aria-label={text}
      >
        {text.split("").map((char, i) => {
          if (char === " ") return <span key={i} className="w-6 inline-block" />;
          return (
            <VariableChar key={i} char={char} mousePos={mousePos} index={i} />
          );
        })}
      </div>
      
      <p className="mt-8 text-xs text-[rgba(255,200,200,0.28)] font-['JetBrains_Mono'] tracking-[0.1em]">
        PRESSURE-SENSITIVE VARIABLE TYPOGRAPHY
      </p>
    </section>
  );
}

function VariableChar({
  char,
  mousePos,
  index,
}: {
  char: string;
  mousePos: { x: number; y: number };
  index: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [styles, setStyles] = useState<React.CSSProperties>({});

  useEffect(() => {
    const updateStyle = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(mousePos.x - cx, mousePos.y - cy);
      const maxD = 200;
      const t = Math.max(0, 1 - dist / maxD);
      const wt = 300 + t * 600;
      
      setStyles({
        fontVariationSettings: `"wght" ${wt}`,
        color: t > 0.5 
          ? `rgba(255, ${Math.round(200 - t * 200)}, ${Math.round(180 - t * 180)}, 1)` 
          : "rgba(255, 235, 235, 0.93)",
        transform: `scaleY(${1 + t * 0.15}) translateY(${-t * 4}px)`,
        display: "inline-block",
      });
    };

    updateStyle();
    const interval = setInterval(updateStyle, 16);
    return () => clearInterval(interval);
  }, [mousePos]);

  return (
    <span
      ref={ref}
      className="font-['Playfair_Display'] transition-none will-change-[font-variation-settings,color,transform]"
      style={styles}
    >
      {char}
    </span>
  );
}