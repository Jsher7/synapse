"use client";

import { useEffect, useState } from "react";

const cards = [
  {
    span: "span2",
    label: "Graph Engine",
    title: "GPU-Accelerated 3D Knowledge Graph",
    desc: "WebGL force-directed layout running at 120fps. InstancedMesh for thousands of nodes. Custom edge shaders with flowing data direction indicators.",
  },
  {
    label: "Real-time",
    title: "Sub-80ms Sync",
    desc: "CRDT + Socket.io. Every edit broadcasts in under 80ms.",
  },
  {
    tall: true,
    label: "AI Pipeline",
    title: "Agentic Entity Extraction",
    desc: "LangGraph directed multi-step agent powered by Claude. Detects entities, classifies relationships, scores confidence, deduplicates via vector similarity, and checks for contradictions — all streaming in real time.",
  },
  {
    label: "Performance",
    title: "Rust → WebAssembly",
    desc: "14× faster graph traversal than JS. Barnes-Hut octree + bidirectional Dijkstra.",
  },
  {
    span: "span2",
    label: "Collaboration",
    title: "Multiplayer Brain — Build Together in Real Time",
    desc: "Yjs CRDT ensures conflict-free edits. WebGL presence cursors exist in 3D world space. Avatar auras glow around the node each collaborator is inspecting.",
  },
];

export default function Features() {
  const [hoverPos, setHoverPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHoverPos({ x, y });
  };

  return (
    <section id="features" className="bg-[#0c0808] py-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <p className="font-['JetBrains_Mono'] text-xs tracking-[0.2em] uppercase text-[#C8102E] mb-6">
          // 02 · Features
        </p>

        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-0.5 mt-12"
          style={{ gridTemplateRows: "repeat(2, 220px)" }}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              className={`bg-[#1a1010] relative overflow-hidden p-7 cursor-none transition-colors duration-300 hover:bg-[#211515] ${
                card.span === "span2" ? "md:col-span-2" : ""
              } ${card.tall ? "md:row-span-2" : ""}`}
              style={{
                gridColumn: card.span === "span2" ? "span 2" : undefined,
                gridRow: card.tall ? "span 2" : undefined,
              }}
              onMouseMove={handleMouseMove}
            >
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  background: `radial-gradient(300px circle at ${hoverPos.x}% ${hoverPos.y}%, rgba(200,16,46,0.08), transparent 80%)`,
                  opacity: 0,
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none rounded-none p-px transition-opacity duration-300"
                style={{
                  background: `radial-gradient(300px circle at ${hoverPos.x}% ${hoverPos.y}%, rgba(200,16,46,0.5), transparent 40%)`,
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  opacity: 0,
                }}
              />
              <p className="font-['JetBrains_Mono'] text-xs tracking-[0.2em] uppercase text-[#C8102E] mb-3">
                {card.label}
              </p>
              <h3 className="font-['Playfair_Display'] text-lg font-bold leading-snug mb-2">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-[rgba(255,225,225,0.5)]">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}