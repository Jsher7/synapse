"use client";

import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isBig, setIsBig] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsBig(true);
    const handleMouseLeave = () => setIsBig(false);

    const elements = document.querySelectorAll("button, a, .how-card, .bento-card, .testi-card");
    elements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        id="cur"
        className={`fixed rounded-full bg-[#C8102E] pointer-events-none z-[9999] transition-all duration-150 ${
          isBig ? "w-8 h-8 border border-[#C8102E] bg-[rgba(200,16,46,0.2)]" : "w-2.5 h-2.5"
        }`}
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
          mixBlendMode: "screen",
        }}
      />
    </>
  );
}