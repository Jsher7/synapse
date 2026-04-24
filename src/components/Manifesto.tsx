"use client";

import { useEffect, useRef, useState } from "react";

export default function Manifesto() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [animated, setAnimated] = useState(false);
  const sentence = "From scattered thoughts to synaptic clarity — where every idea finds its constellation.";
  const redWords = ["scattered", "synaptic", "constellation."];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (textRef.current) observer.observe(textRef.current);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <section className="bg-[#0c0808] py-28 px-6 md:px-12 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,16,46,0.06)_0%,transparent_70%)]" />
      
      <p ref={textRef} className="relative font-['Playfair_Display'] text-3xl md:text-5xl font-bold leading-tight text-[rgba(255,245,245,0.93)] max-w-3xl mx-auto">
        {sentence.split(" ").map((word, i) => {
          const cleanWord = word.replace(/[.,]/g, "").toLowerCase();
          const isRed = redWords.includes(cleanWord);
          return (
            <span key={i} className="inline-block overflow-hidden mx-1">
              <span
                className={`inline-block transform translate-y-[110%] opacity-0 ${
                  isRed ? "text-[#C8102E]" : ""
                }`}
                style={{
                  transition: `transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.04}s, opacity 0.6s ${i * 0.04}s`,
                  transform: animated ? "translateY(0)" : "translateY(110%)",
                  opacity: animated ? 1 : 0,
                }}
              >
                {word}{" "}
              </span>
            </span>
          );
        })}
      </p>
    </section>
  );
}