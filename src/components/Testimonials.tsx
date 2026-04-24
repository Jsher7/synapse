"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      '"It feels like Figma for thinking. I dropped my entire semester of lecture notes and watched a constellation assemble itself. I\'ve never revised like this."',
    name: "Elena Vasquez",
    role: "Graduate Student, MIT Neuroscience",
  },
  {
    quote:
      '"The contradiction detection alone is worth it. It surfaced a conflict between two papers I\'d been citing together for months. The AI flagged it in seconds."',
    name: "Dr. James Okafor",
    role: "Research Lead, DeepMind",
  },
];

export default function Testimonials() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    const el = document.getElementById("testimonials");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" className="bg-[#050505] py-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <p className="font-['JetBrains_Mono'] text-xs tracking-[0.2em] uppercase text-[#C8102E] mb-6">
          // 03 · Voices
        </p>

        <div className="grid md:grid-cols-2 gap-0.5 mt-12">
          {testimonials.map((testi, i) => (
            <div
              key={i}
              className="bg-[#1a1010] p-10 relative overflow-hidden transition-all duration-700"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "none" : "translateY(30px)",
                transitionDelay: `${i * 0.12}s`,
              }}
            >
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8102E] to-transparent" />
              <p className="font-['Playfair_Display'] text-base leading-relaxed italic text-[rgba(255,245,245,0.93)] mb-6">
                {testi.quote}
              </p>
              <p className="font-['JetBrains_Mono'] text-xs tracking-[0.15em] uppercase text-[#C8102E]">
                {testi.name}
              </p>
              <p className="text-sm text-[rgba(255,200,200,0.28)] mt-1">
                {testi.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}