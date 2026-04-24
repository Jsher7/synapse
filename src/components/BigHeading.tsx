"use client";

import { useEffect, useRef, useState } from "react";

export default function BigHeading() {
  const ref = useRef<HTMLSpanElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-hidden px-6 md:px-12" aria-hidden="true">
      <span
        ref={ref}
        className="font-['Bebas_Neue'] text-[5rem] md:text-[10rem] lg:text-[14rem] leading-[0.9] tracking-tight block whitespace-nowrap"
        style={{
          background: "linear-gradient(to bottom, rgba(255,245,245,0.93) 0%, transparent 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          transform: animated ? "skewX(0deg)" : "translateX(-3vw) skewX(-2deg)",
          opacity: animated ? 1 : 0,
          transition: "transform 1s cubic-bezier(0.4, 0, 0.2, 1), opacity 1s ease",
        }}
      >
        SYNAPTIC CLARITY
      </span>
    </div>
  );
}