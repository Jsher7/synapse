"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#050505] border-t border-[rgba(200,16,46,0.12)] py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="font-['Bebas_Neue'] text-6xl md:text-9xl leading-none text-[rgba(200,16,46,0.08)] tracking-wider select-none">
          SYNAPSE
        </div>
        
        <div className="flex flex-col gap-3 text-right">
          <Link href="#" className="text-sm text-[rgba(255,225,225,0.5)] no-underline transition-colors hover:text-[rgba(255,245,245,0.93)]">
            Instagram
          </Link>
          <Link href="#" className="text-sm text-[rgba(255,225,225,0.5)] no-underline transition-colors hover:text-[rgba(255,245,245,0.93)]">
            Twitter / X
          </Link>
          <Link href="#" className="text-sm text-[rgba(255,225,225,0.5)] no-underline transition-colors hover:text-[rgba(255,245,245,0.93)]">
            GitHub
          </Link>
          <Link href="#" className="text-sm text-[rgba(255,225,225,0.5)] no-underline transition-colors hover:text-[rgba(255,245,245,0.93)]">
            Discord
          </Link>
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto mt-8">
        <p className="font-['JetBrains_Mono'] text-xs text-[rgba(255,200,200,0.28)] tracking-[0.1em]">
          © {currentYear} Synapse · Built for PS-13 · Claude-Powered Intelligence
        </p>
      </div>
    </footer>
  );
}