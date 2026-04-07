"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-black/5">
      <div className="flex justify-between items-center px-6 md:px-12 py-3 max-w-screen-xl mx-auto">
        <a href="/" className="flex items-center gap-2">
          <Image
            src="/assets/logo-icon.png"
            alt="Othello Twist Logo"
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="text-lg font-semibold tracking-tight text-[#1d1d1f]">Othello Twist</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-[#1d1d1f]/80 font-normal tracking-tight text-xs hover:text-[#1d1d1f] transition-colors">Grinders</a>
          <a href="#products" className="text-[#1d1d1f]/80 font-normal tracking-tight text-xs hover:text-[#1d1d1f] transition-colors">Accessories</a>
          <a href="#story" className="text-[#1d1d1f]/80 font-normal tracking-tight text-xs hover:text-[#1d1d1f] transition-colors">Story</a>
          <a href="#contact" className="text-[#1d1d1f]/80 font-normal tracking-tight text-xs hover:text-[#1d1d1f] transition-colors">Support</a>
        </div>
        <a
          href="#contact"
          className="flex items-center gap-1 text-[#1d1d1f] opacity-80 hover:opacity-100 transition-opacity"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
            <path d="M3 6h18"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </a>
      </div>
    </nav>
  );
}
