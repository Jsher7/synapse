'use client';

import { useEffect, useRef } from 'react';

/* ═════════════════════════════════════════════════════════════
   SYNAPSE LANDING PAGE COMPONENT
   Built from the new frontend design
════════════════════════════════════════════════════ */

export default function Home() {
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cursor
    const cur = cursorRef.current;
    let mx = 0, my = 0;
    
    const handleMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (cur) {
        cur.style.left = mx + 'px';
        cur.style.top = my + 'px';
      }
    };

    window.addEventListener('mousemove', handleMove);

    // Intersection observers
    const revObs = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    const testiObs = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          testiObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.18 });

    document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));
    document.querySelectorAll('.testi-item').forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = (i * 0.13) + 's';
      testiObs.observe(el);
    });

    // Counter
    const cntObs = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        const end = +(el.dataset.count || '0');
        const suf = el.dataset.suffix || '';
        const dur = 1400;
        const st = performance.now();

        function tick(now: number) {
          const p = Math.min(1, (now - st) / dur);
          const ease = 1 - Math.pow(1 - p, 4);
          el.textContent = Math.round(ease * end) + suf;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = end + suf;
        }

        requestAnimationFrame(tick);
        cntObs.unobserve(el);
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach((el) => cntObs.observe(el));

    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html { overflow-x: hidden; }
        body {
          background: #d4621a;
          font-family: 'Syne', sans-serif;
          cursor: none;
          overflow-x: hidden;
        }
        
        /* Cursor */
        #cur {
          position: fixed;
          width: 8px;
          height: 8px;
          background: #fff;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          mix-blend-mode: difference;
          transition: width 0.2s, height 0.2s;
        }
        #cur.big { width: 32px; height: 32px; }

        /* Hero Panel */
        .hero-panel {
          background: #d4621a;
          padding: 2vw;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #111010;
          overflow: hidden;
        }
        #hero-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
        .corner {
          position: absolute;
          font-family: 'DM Mono', monospace;
          font-size: clamp(0.55rem, 0.75vw, 0.78rem);
          font-weight: 300;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.65);
          z-index: 10;
        }
        .c-tl { top: 2.5%; left: 2.5%; }
        .c-tr { top: 2.5%; right: 2.5%; text-align: right; }
        .c-bl { bottom: 2.5%; left: 2.5%; display: flex; align-items: center; gap: 0.75rem; }
        .c-br { bottom: 2.5%; right: 2.5%; text-align: right; }
        .c-line {
          width: 3.5rem;
          height: 1px;
          background: rgba(255, 255, 255, 0.35);
          display: inline-block;
        }
        .scroll-cue {
          position: absolute;
          bottom: 2.5%;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'DM Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.25);
          z-index: 10;
          animation: fade 2.5s ease-in-out infinite;
        }
        @keyframes fade {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.7; }
        }

        /* Intro Panel */
        .intro-panel {
          background: #d4621a;
          padding: 8vw 6vw;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }
        .intro-inner {
          max-width: 1100px;
          margin: 0 auto;
          width: 100%;
        }
        .eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: clamp(0.55rem, 0.68vw, 0.72rem);
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(10, 8, 5, 0.42);
          margin-bottom: 3.5rem;
        }
        .intro-h1 {
          font-size: clamp(3.2rem, 6.5vw, 7.5rem);
          font-weight: 800;
          line-height: 0.98;
          letter-spacing: -0.035em;
          color: #0a0805;
          margin-bottom: 5rem;
        }
        .intro-h1 em {
          font-style: italic;
          font-weight: 400;
        }
        .intro-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: end;
        }
        .intro-body {
          font-size: clamp(0.88rem, 1.05vw, 1.1rem);
          line-height: 1.82;
          color: rgba(10, 8, 5, 0.58);
          font-weight: 400;
        }
        .stat-col {
          display: flex;
          flex-direction: column;
          gap: 2.2rem;
          align-items: flex-end;
        }
        .stat { text-align: right; }
        .stat-num {
          font-size: clamp(2.8rem, 4.2vw, 5rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          color: #0a0805;
          line-height: 1;
        }
        .stat-lbl {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.17em;
          text-transform: uppercase;
          color: rgba(10, 8, 5, 0.38);
          margin-top: 0.3rem;
        }

        /* Statement Panel */
        .statement-panel {
          background: #0a0805;
          padding: 9vw 6vw;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }
        .statement-inner {
          max-width: 1100px;
          margin: 0 auto;
          width: 100%;
        }
        .section-tag {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(212, 98, 26, 0.55);
          margin-bottom: 3rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .section-tag::before {
          content: '';
          width: 1.8rem;
          height: 1px;
          background: rgba(212, 98, 26, 0.35);
          display: inline-block;
        }
        .statement-h {
          font-size: clamp(2.6rem, 5.2vw, 6.2rem);
          font-weight: 700;
          line-height: 1.06;
          letter-spacing: -0.028em;
          color: rgba(245, 238, 228, 0.88);
          margin-bottom: 5.5rem;
        }
        .statement-h .acc {
          color: #d4621a;
          font-style: italic;
          font-weight: 400;
        }
        .rule {
          width: 100%;
          height: 1px;
          background: rgba(255, 255, 255, 0.06);
          margin-bottom: 4.5rem;
        }
        .three-cols {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3.5rem;
        }
        .col-label {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(212, 98, 26, 0.45);
          margin-bottom: 1.1rem;
        }
        .col-text {
          font-size: clamp(0.82rem, 0.92vw, 0.96rem);
          line-height: 1.8;
          color: rgba(245, 238, 228, 0.38);
          font-weight: 300;
        }

        /* How Panel */
        .how-panel {
          background: #0a0805;
          padding: 0 6vw 9vw;
        }
        .how-inner {
          max-width: 1100px;
          margin: 0 auto;
        }
        .how-rule {
          width: 100%;
          height: 1px;
          background: rgba(255, 255, 255, 0.06);
          margin-bottom: 5rem;
        }
        .how-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: rgba(255, 255, 255, 0.06);
        }
        .how-card {
          background: #0a0805;
          padding: 3rem 2.5rem 3.5rem;
          transition: background 0.35s;
        }
        .how-card:hover { background: #130f0b; }
        .how-n {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.18em;
          color: rgba(212, 98, 26, 0.42);
          margin-bottom: 2.8rem;
        }
        .how-title {
          font-size: clamp(1.3rem, 1.8vw, 2rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: rgba(245, 238, 228, 0.82);
          line-height: 1.18;
          margin-bottom: 1.1rem;
        }
        .how-text {
          font-size: 0.86rem;
          line-height: 1.78;
          color: rgba(245, 238, 228, 0.32);
          font-weight: 300;
        }
        .how-tag {
          font-family: 'DM Mono', monospace;
          font-size: 0.56rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(212, 98, 26, 0.38);
          margin-top: 1.8rem;
        }

        /* Ribbon Panel */
        .ribbon-panel {
          background: #d4621a;
          padding: 2vw;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ribbon-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #0a0805;
          overflow: hidden;
        }
        #wave-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }
        .ribbon-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          pointer-events: none;
          z-index: 5;
        }
        .ribbon-big {
          font-size: clamp(3.5rem, 9vw, 10.5rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          color: rgba(245, 238, 228, 0.055);
          text-align: center;
          line-height: 0.95;
          user-select: none;
        }
        .ribbon-big em {
          font-style: italic;
          font-weight: 400;
        }

        /* Variable Font Panel */
        .vfont-panel {
          background: #0a0805;
          min-height: 55vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 5vw 6vw;
          gap: 1.8rem;
        }
        .vfont-hint {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(245, 238, 228, 0.18);
        }
        #vfont-text {
          font-size: clamp(3rem, 7.5vw, 9rem);
          font-weight: 700;
          letter-spacing: -0.035em;
          color: rgba(245, 238, 228, 0.78);
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.02em;
          user-select: none;
          line-height: 1;
        }
        .vchar {
          display: inline-block;
          font-family: 'Syne', sans-serif;
          will-change: transform, color;
          transition: color 0.08s;
        }
        .vspace { display: inline-block; width: 0.26em; }

        /* Testimonial Panel */
        .testi-panel {
          background: #d4621a;
          padding: 8vw 6vw;
        }
        .testi-inner {
          max-width: 920px;
          margin: 0 auto;
        }
        .testi-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(10, 8, 5, 0.38);
          margin-bottom: 3rem;
        }
        .testi-item {
          border-top: 1px solid rgba(10, 8, 5, 0.14);
          padding: 2.8rem 0;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 4rem;
          align-items: start;
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .testi-item.in {
          opacity: 1;
          transform: none;
        }
        .testi-q {
          font-size: clamp(1.05rem, 1.5vw, 1.55rem);
          line-height: 1.52;
          font-weight: 600;
          color: #0a0805;
          letter-spacing: -0.01em;
        }
        .testi-meta { text-align: right; }
        .testi-name {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          color: rgba(10, 8, 5, 0.45);
          text-transform: uppercase;
        }
        .testi-role {
          font-size: 0.78rem;
          color: rgba(10, 8, 5, 0.3);
          margin-top: 0.3rem;
        }

        /* CTA Panel */
        .cta-panel {
          background: #0a0805;
          padding: 10vw 6vw;
          min-height: 75vh;
          display: flex;
          align-items: center;
        }
        .cta-inner {
          max-width: 1100px;
          margin: 0 auto;
          width: 100%;
        }
        .cta-h {
          font-size: clamp(3.5rem, 7.5vw, 9rem);
          font-weight: 800;
          line-height: 0.93;
          letter-spacing: -0.04em;
          color: rgba(245, 238, 228, 0.88);
          margin-bottom: 5rem;
        }
        .cta-h em {
          font-style: italic;
          font-weight: 400;
          color: #d4621a;
        }
        .cta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 2.5rem;
          flex-wrap: wrap;
          gap: 2rem;
        }
        .cta-sub {
          font-size: 0.9rem;
          color: rgba(245, 238, 228, 0.28);
          font-weight: 300;
          max-width: 400px;
          line-height: 1.75;
        }
        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
          padding: 1rem 2.2rem;
          border: 1px solid rgba(245, 238, 228, 0.14);
          border-radius: 100px;
          font-family: 'Syne', sans-serif;
          font-size: 0.76rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(245, 238, 228, 0.75);
          background: transparent;
          cursor: none;
          transition: background 0.25s, border-color 0.25s, color 0.25s;
        }
        .cta-btn:hover {
          background: #d4621a;
          border-color: #d4621a;
          color: #fff;
        }
        .cta-arrow {
          transition: transform 0.25s;
        }
        .cta-btn:hover .cta-arrow {
          transform: translateX(5px);
        }

        /* Footer */
        .site-footer {
          background: #0a0805;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 2.5rem 6vw;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .foot-logo {
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: rgba(245, 238, 228, 0.4);
        }
        .foot-logo span { color: #d4621a; }
        .foot-links { display: flex; gap: 2.5rem; }
        .foot-links a {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(245, 238, 228, 0.2);
          text-decoration: none;
          transition: color 0.2s;
        }
        .foot-links a:hover { color: rgba(245, 238, 228, 0.55); }
        .foot-copy {
          font-family: 'DM Mono', monospace;
          font-size: 0.56rem;
          letter-spacing: 0.1em;
          color: rgba(245, 238, 228, 0.12);
        }

        /* Reveal Animation */
        .reveal {
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.in {
          opacity: 1;
          transform: none;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .intro-row,
          .three-cols,
          .how-grid,
          .cta-row {
            grid-template-columns: 1fr;
          }
          .how-grid { gap: 1px; }
          .stat-col { align-items: flex-start; }
          .stat { text-align: left; }
          .testi-item { grid-template-columns: 1fr; }
          .testi-meta { text-align: left; }
          .foot-links { display: none; }
        }
      `}</style>

      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap"
        rel="stylesheet"
      />

      <div id="cur" ref={cursorRef}></div>

      {/* PANEL 1 - HERO FRAME */}
      <section className="hero-panel">
        <div className="hero-frame">
          <canvas id="hero-canvas" ref={heroCanvasRef}></canvas>
          <div className="corner c-tl">Synapse</div>
          <div className="corner c-tr">Scroll To Start</div>
          <div className="corner c-bl">
            <span>There is no limit</span>
            <span className="c-line"></span>
          </div>
          <div className="corner c-br">to those who think in graphs</div>
          <div className="scroll-cue">↓ scroll</div>
        </div>
      </section>

      {/* PANEL 2 - INTRO */}
      <section className="intro-panel">
        <div className="intro-inner">
          <p className="eyebrow reveal">PS-13 · EdTech · 2026</p>
          <h1 className="intro-h1 reveal" style={{ transitionDelay: '0.08s' }}>
            A real-time<br />
            <em>knowledge graph</em><br />
            engine.
          </h1>
          <div className="intro-row reveal" style={{ transitionDelay: '0.18s' }}>
            <p className="intro-body">
              Students, researchers, and teams stream raw thought — lectures, notes, voice, images — into a living 3D brain that extracts concepts, links them intelligently, and lets every collaborator edit the same neural map simultaneously.
            </p>
            <div className="stat-col">
              <div className="stat">
                <div className="stat-num" data-count="120">0</div>
                <div className="stat-lbl">FPS Graph Canvas</div>
              </div>
              <div className="stat">
                <div className="stat-num" data-count="80" data-suffix="ms">0</div>
                <div className="stat-lbl">Sync Latency</div>
              </div>
              <div className="stat">
                <div className="stat-num" data-count="50" data-suffix="+">0</div>
                <div className="stat-lbl">Concurrent Nodes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PANEL 3 - DARK STATEMENT */}
      <section className="statement-panel">
        <div className="statement-inner">
          <p className="section-tag reveal">What makes Synapse different</p>
          <h2 className="statement-h reveal" style={{ transitionDelay: '0.1s' }}>
            Most note apps are flat text.<br />
            Most mind-maps are <span className="acc">2D static</span> diagrams.<br />
            Synapse is neither.
          </h2>
          <div className="rule"></div>
          <div className="three-cols">
            <div className="reveal">
              <p className="col-label">GPU-First</p>
              <p className="col-text">WebGL &amp; WebGPU rendering at 120fps. InstancedMesh for thousands of nodes. Custom GLSL edge shaders pulse in the direction of information flow.</p>
            </div>
            <div className="reveal" style={{ transitionDelay: '0.1s' }}>
              <p className="col-label">Real-Time</p>
              <p className="col-text">CRDT + Socket.io sync under 80ms. Two users on opposite sides of the planet building the same graph, watching each other&apos;s cursors in 3D world space.</p>
            </div>
            <div className="reveal" style={{ transitionDelay: '0.2s' }}>
              <p className="col-label">AI-Native</p>
              <p className="col-text">LangGraph agentic pipeline powered by Claude. Drop a PDF. Watch entities bloom into nodes. Watch edges draw themselves. No tagging. No templates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PANEL 4 - HOW IT WORKS */}
      <section className="how-panel">
        <div className="how-inner">
          <div className="how-rule"></div>
          <div className="how-grid">
            <div className="how-card reveal">
              <p className="how-n">01 / CAPTURE</p>
              <h3 className="how-title">Type, speak,<br />or upload</h3>
              <p className="how-text">Any input — typed notes, transcribed speech, uploaded PDFs. Synapse ingests it all and prepares for intelligence extraction.</p>
              <p className="how-tag">→ Text · Audio · Files</p>
            </div>
            <div className="how-card reveal" style={{ transitionDelay: '0.1s' }}>
              <p className="how-n">02 / EXTRACT</p>
              <h3 className="how-title">AI finds entities<br />&amp; links</h3>
              <p className="how-text">10-step agentic pipeline. Detects concepts, classifies relationships, scores confidence, deduplicates, checks contradictions — streaming live.</p>
              <p className="how-tag">→ Claude · LangGraph · Neo4j</p>
            </div>
            <div className="how-card reveal" style={{ transitionDelay: '0.2s' }}>
              <p className="how-n">03 / EXPLORE</p>
              <h3 className="how-title">Navigate the<br />living graph</h3>
              <p className="how-text">Multi-hop path search. 3D force layout. Collaborative cursors. Click a node — the AI suggests three missing connections you never knew you needed.</p>
              <p className="how-tag">→ WebGL · R3F · Socket.io</p>
            </div>
          </div>
        </div>
      </section>

      {/* PANEL 5 - SECOND RIBBON FRAME */}
      <section className="ribbon-panel">
        <div className="ribbon-frame">
          <canvas id="wave-canvas" ref={waveCanvasRef}></canvas>
          <div className="ribbon-overlay">
            <div className="ribbon-big">
              Synaptic<br /><em>Clarity.</em>
            </div>
          </div>
          <div className="corner c-tl" style={{ color: 'rgba(255,255,255,0.3)' }}>Knowledge Graph Engine</div>
          <div className="corner c-br" style={{ color: 'rgba(255,255,255,0.3)' }}>Live Demo ↗</div>
        </div>
      </section>

      {/* PANEL 6 - VARIABLE FONT INTERACTIVE */}
      <section className="vfont-panel">
        <p className="vfont-hint">Move your cursor — pressure-sensitive typography</p>
        <div id="vfont-text">
          {'Synaptic Clarity'.split('').map((char, i) => (
            char === ' ' ? (
              <span key={i} className="vspace"></span>
            ) : (
              <span key={i} className="vchar">{char}</span>
            )
          ))}
        </div>
      </section>

      {/* PANEL 7 - TESTIMONIALS */}
      <section className="testi-panel">
        <div className="testi-inner">
          <p className="testi-eyebrow">What people say</p>
          <div className="testi-item">
            <p className="testi-q">&quot;It feels like Figma for thinking. I dropped my entire semester of lecture notes and watched a constellation assemble itself.&quot;</p>
            <div className="testi-meta">
              <p className="testi-name">Elena Vasquez</p>
              <p className="testi-role">MIT Neuroscience</p>
            </div>
          </div>
          <div className="testi-item">
            <p className="testi-q">&quot;The contradiction detection surfaced a conflict between two papers I&apos;d been citing together for months. The AI flagged it in seconds.&quot;</p>
            <div className="testi-meta">
              <p className="testi-name">Dr. James Okafor</p>
              <p className="testi-role">Research Lead, DeepMind</p>
            </div>
          </div>
          <div className="testi-item">
            <p className="testi-q">&quot;Three continents, one graph. Watching each other&apos;s cursors move through the knowledge space in real time — nothing else does this.&quot;</p>
            <div className="testi-meta">
              <p className="testi-name">Yui Tanaka</p>
              <p className="testi-role">PhD Student, Tokyo University</p>
            </div>
          </div>
        </div>
      </section>

      {/* PANEL 8 - CTA */}
      <section className="cta-panel">
        <div className="cta-inner">
          <p className="section-tag reveal">Begin now</p>
          <h2 className="cta-h reveal" style={{ transitionDelay: '0.1s' }}>
            Your mind,<br /><em>but luminous.</em>
          </h2>
          <div className="cta-row reveal" style={{ transitionDelay: '0.2s' }}>
            <p className="cta-sub">Drop a PDF of lecture notes. Watch your thinking assemble into a rotating 3D constellation. Invite a friend. All within 60 seconds of opening the page.</p>
            <button className="cta-btn">
              Launch Graph
              <span className="cta-arrow">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="foot-logo">SYNAPSE<span>.</span></div>
        <div className="foot-links">
          <a href="#">GitHub</a>
          <a href="#">Discord</a>
          <a href="#">Twitter</a>
          <a href="#">Careers</a>
        </div>
        <p className="foot-copy">© 2026 Synapse · PS-13 · Built with Claude</p>
      </footer>
    </>
  );
}