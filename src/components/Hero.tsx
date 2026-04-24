"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [statsAnimated, setStatsAnimated] = useState(false);

  const words = ["From", "Scattered", "Thoughts", "to", "Synaptic", "Clarity."];
  
  const stats = [
    { label: "Concurrent Nodes", value: 50, suffix: "+" },
    { label: "ms Sync Latency", value: 80, suffix: "ms" },
    { label: "FPS Graph Canvas", value: 120, suffix: "fps" },
    { label: "Multi-User Edits", value: Infinity, suffix: "∞" },
  ];

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;
    
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const redColors = [0xC8102E, 0xFF2D47, 0xFF6B35, 0x8B0017, 0xE8203E];
    const tubes: { mesh: THREE.Mesh; offset: number; speed: number }[] = [];
    const mouse = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };

    for (let i = 0; i < 5; i++) {
      const pts = [];
      const segments = 6;
      for (let j = 0; j < segments; j++) {
        const angle = (j / segments) * Math.PI * 2 + i * (Math.PI * 2 / 5);
        pts.push(
          new THREE.Vector3(
            Math.cos(angle) * 3 + (Math.random() - 0.5) * 2,
            Math.sin(angle) * 2 + (Math.random() - 0.5) * 1.5,
            (Math.random() - 0.5) * 2
          )
        );
      }
      pts.push(pts[0].clone());
      const curve = new THREE.CatmullRomCurve3(pts, true);
      const geo = new THREE.TubeGeometry(curve, 80, 0.06 + i * 0.02, 12, true);
      const mat = new THREE.MeshBasicMaterial({
        color: redColors[i % redColors.length],
        transparent: true,
        opacity: 0.18 + i * 0.04,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      tubes.push({ mesh, offset: i * (Math.PI * 2 / 5), speed: 0.0008 + i * 0.0002 });
    }

    const pGeo = new THREE.BufferGeometry();
    const pCount = 120;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 20;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xff2d47,
      size: 0.04,
      transparent: true,
      opacity: 0.5,
    });
    scene.add(new THREE.Points(pGeo, pMat));

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    let t = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      t += 0.004;
      smooth.x += (mouse.x * 0.4 - smooth.x) * 0.04;
      smooth.y += (mouse.y * 0.25 - smooth.y) * 0.04;
      tubes.forEach((tb) => {
        tb.mesh.rotation.x = smooth.y * 0.2 + Math.sin(t * 0.5 + tb.offset) * 0.08;
        tb.mesh.rotation.y = smooth.x * 0.3 + Math.cos(t * 0.4 + tb.offset) * 0.08;
        tb.mesh.rotation.z = t * tb.speed * 20;
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsAnimated(true);
        }
      },
      { threshold: 0.5 }
    );
    const statsEl = document.getElementById("hero-stats");
    if (statsEl) observer.observe(statsEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 md:px-12 pt-32 pb-16">
      <canvas ref={canvasRef} id="tubes-canvas" className="absolute inset-0 z-0" />

      <div className="relative z-10 text-center max-w-4xl">
        <div className="inline-block overflow-hidden mb-8">
          <span className="inline-block font-['JetBrains_Mono'] text-xs tracking-[0.25em] uppercase text-[#C8102E] border border-[rgba(200,16,46,0.15)] px-4 py-2 rounded-full transform translate-y-full animate-[slideUp_0.8s_cubic-bezier(0.16,1,0.3,1)_0.3s_forwards]">
            // EdTech · 2026 · PS-13
          </span>
        </div>

        <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6 flex flex-wrap justify-center gap-1">
          {words.map((word, wi) => (
            <span key={wi} className="word flex overflow-hidden mx-0.5">
              {word.split("").map((char, ci) => (
                <span
                  key={ci}
                  className={`inline-block transform translate-y-[110%] animate-[charUp_0.7s_cubic-bezier(0.16,1,0.3,1)_both] ${
                    wi === 4 ? "text-[#FF2D47] italic" : ""
                  }`}
                  style={{ animationDelay: `${wi * 0.12 + ci * 0.03 + 0.5}s` }}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="text-base md:text-lg text-[rgba(255,225,225,0.5)] leading-7 max-w-xl mx-auto mb-12">
          A real-time, collaborative knowledge graph engine — where ideas become nodes, thoughts become edges, and learning becomes a{" "}
          <strong className="text-[rgba(255,245,245,0.93)]">living brain</strong>.
        </p>

        <div className="flex gap-4 justify-center items-center flex-wrap">
          <button className="relative overflow-hidden px-8 py-3.5 rounded-full bg-[#0c0808] font-['DM_Sans'] text-sm tracking-[0.1em] uppercase text-white cursor-none transition-transform hover:scale-[1.02] active:scale-[0.98]">
            <span className="absolute inset-0 rounded-full p-px bg-conic-gradient from-[var(--a,0deg)] transparent 0%, #C8102E 40%, #FF6B35 50%, transparent 60%, transparent 100% animate-[spin_2.5s_linear_infinite]" style={{ "--a": "0deg" } as React.CSSProperties } />
            <span className="relative z-10">Launch Graph →</span>
          </button>
          <button className="text-xs tracking-[0.12em] uppercase text-[rgba(255,225,225,0.5)] bg-transparent border-none cursor-none font-['DM_Sans'] py-3.5 px-6 transition-colors hover:text-[rgba(255,245,245,0.93)]">
            Watch Demo
          </button>
        </div>
      </div>

      <div id="hero-stats" className="flex gap-8 md:gap-12 justify-center mt-20 flex-wrap relative z-10">
        {stats.map((stat, i) => (
          <div key={i} className="text-center overflow-hidden">
            <div className="font-['Bebas_Neue'] text-4xl md:text-5xl text-[rgba(255,245,245,0.93)] tracking-wider transform translate-y-16 transition-all duration-800 ease-out">
              {statsAnimated ? (
                <Counter value={stat.value} suffix={stat.suffix} />
              ) : (
                "0"
              )}
            </div>
            <div className="text-xs tracking-[0.2em] uppercase text-[rgba(255,200,200,0.28)] mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 font-['JetBrains_Mono'] text-xs tracking-[0.2em] uppercase text-[rgba(255,200,200,0.28)]">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#C8102E] animate-pulse" />
        <span>Scroll</span>
      </div>
    </section>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (value === Infinity) {
      setCount(Infinity);
      return;
    }
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(ease * value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);

  if (value === Infinity) return <span>∞</span>;
  return <span>{count}{suffix}</span>;
}