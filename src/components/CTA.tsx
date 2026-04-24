"use client";

import { useEffect, useState } from "react";

export default function CTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    const el = document.getElementById("cta-section");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cta-section" className="bg-[#0c0808] text-center py-28 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(200,16,46,0.15)_0%,transparent_60%)]" />
      
      <div className="relative z-10 max-w-5xl mx-auto">
        <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl font-black leading-tight mb-8">
          <span className="clip-wrap">
            <span
              className={`clip-inner ${visible ? "in" : ""}`}
              style={{ transitionDelay: "0s" }}
            >
              Your mind,
            </span>
          </span>
          <br />
          <span className="clip-wrap">
            <span
              className={`clip-inner ${visible ? "in" : ""} italic text-[#FF2D47]`}
              style={{ transitionDelay: "0.1s" }}
            >
              but luminous.
            </span>
          </span>
        </h2>
        
        <p className="text-base text-[rgba(255,225,225,0.5)] max-w-md mx-auto leading-7 mb-12">
          Drop a PDF of lecture notes. Watch your thinking assemble into a rotating 3D constellation. Invite a friend. All within 60 seconds.
        </p>
        
        <button className="relative overflow-hidden px-8 py-3.5 rounded-full bg-[#0c0808] font-['DM_Sans'] text-sm tracking-[0.1em] uppercase text-white cursor-none transition-transform hover:scale-[1.02] active:scale-[0.98]">
          <span className="absolute inset-0 rounded-full p-px bg-conic-gradient(from-[var(--a,0deg)] transparent 0%, #C8102E 40%, #FF6B35 50%, transparent 60%, transparent 100%) animate-[spin_2.5s_linear_infinite]" style={{ "--a": "0deg" } as React.CSSProperties } />
          <span className="relative z-10">Begin for Free →</span>
        </button>
      </div>
    </section>
  );
}