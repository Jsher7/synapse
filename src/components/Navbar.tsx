"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[500] px-6 md:px-12 flex items-center justify-between transition-all duration-400 ${
        scrolled
          ? "py-4 bg-[rgba(5,5,5,0.85)] backdrop-blur-xl border-b border-[rgba(200,16,46,0.15)]"
          : "py-8"
      }`}
    >
      <Link href="/" className="font-['Bebas_Neue'] text-2xl tracking-widest no-underline text-[rgba(255,245,245,0.93)]">
        SY<span className="text-[#C8102E]">N</span>APSE<span className="text-[#C8102E]">.</span>
      </Link>
      
      <ul className="hidden md:flex gap-10 list-none">
        <li>
          <Link href="#how" className="text-xs tracking-[0.18em] uppercase text-[rgba(255,225,225,0.5)] no-underline transition-colors hover:text-[rgba(255,245,245,0.93)]">
            Method
          </Link>
        </li>
        <li>
          <Link href="#features" className="text-xs tracking-[0.18em] uppercase text-[rgba(255,225,225,0.5)] no-underline transition-colors hover:text-[rgba(255,245,245,0.93)]">
            Features
          </Link>
        </li>
        <li>
          <Link href="#demo" className="text-xs tracking-[0.18em] uppercase text-[rgba(255,225,225,0.5)] no-underline transition-colors hover:text-[rgba(255,245,245,0.93)]">
            Demo
          </Link>
        </li>
      </ul>

      <button className="text-xs tracking-[0.15em] uppercase py-3 px-6 border border-[#C8102E] text-[#C8102E] bg-transparent rounded-full cursor-none transition-all hover:bg-[#C8102E] hover:text-white">
        Launch Graph
      </button>
    </nav>
  );
}