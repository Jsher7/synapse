"use client";

import { useEffect, useState } from "react";

const cards = [
  {
    num: "01",
    title: "Capture",
    desc: "Type, speak, or upload. Synapse ingests any input — typed notes, transcribed speech, uploaded PDFs — and prepares them for intelligence.",
    tag: "→ Text / Audio / Files",
  },
  {
    num: "02",
    title: "Extract",
    desc: "An agentic AI pipeline powered by Claude identifies entities, definitions, and typed relationships. Every output becomes a node or edge.",
    tag: "→ AI Finds Entities & Links",
  },
  {
    num: "03",
    title: "Explore",
    desc: "Navigate your living 3D knowledge graph with collaborators in real time. Multi-hop path search reveals connections you never knew existed.",
    tag: "→ 3D Graph, Together",
  },
];

export default function HowItWorks() {
  const [visible, setVisible] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute("data-index") || "0");
          if (entry.isIntersecting && !visible.includes(index)) {
            setVisible((prev) => [...prev, index]);
          }
        });
      },
      { threshold: 0.3 }
    );
    document.querySelectorAll(".how-card").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visible]);

  return (
    <section id="how" className="bg-[#050505] py-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <p className="font-['JetBrains_Mono'] text-xs tracking-[0.2em] uppercase text-[#C8102E] mb-6">
          // 01 · Method
        </p>
        
        <div className="grid md:grid-cols-3 gap-0.5 mt-16">
          {cards.map((card, i) => (
            <div
              key={i}
              data-index={i}
              className="how-card bg-[#1a1010] p-10 relative overflow-hidden cursor-none transition-colors duration-300 hover:bg-[#211515]"
            >
              <div
                className="absolute inset-0 bg-[rgba(200,16,46,0.12)] opacity-0 transition-opacity duration-300"
                style={{ opacity: visible.includes(i) ? 1 : 0 }}
              />
              <div className="font-['Bebas_Neue'] text-7xl text-[rgba(200,16,46,0.12)] leading-none mb-4 transition-colors duration-300">
                {card.num}
              </div>
              <h3
                className="font-['Playfair_Display'] text-xl font-bold mb-3 transform transition-all duration-600"
                style={{
                  transform: visible.includes(i) ? "translateY(0)" : "translateY(20px)",
                  opacity: visible.includes(i) ? 1 : 0,
                  transitionDelay: `${i * 0.12}s`,
                }}
              >
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-[rgba(255,225,225,0.5)] mb-4">
                {card.desc}
              </p>
              <p className="font-['JetBrains_Mono'] text-xs tracking-[0.15em] text-[#C8102E] uppercase">
                {card.tag}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}