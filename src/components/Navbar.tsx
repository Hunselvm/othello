"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/[0.72] backdrop-blur-2xl backdrop-saturate-[180%] border-b border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
      <div className="flex justify-between items-center px-6 md:px-12 py-3 max-w-screen-xl mx-auto w-full">
        <a href="/" className="flex items-center gap-2.5">
          <Image
            src="/assets/logo-shakespeare.png"
            alt="Othello Twist Logo"
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
          />
          <span className="text-[15px] font-medium tracking-tight text-[#1d1d1f]">
            Othello
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="/" className="text-[#1d1d1f]/[0.8] hover:text-[#1d1d1f] transition-colors text-[13px] font-normal">
            Home
          </a>
          <a href="#products" className="text-[#1d1d1f]/[0.8] hover:text-[#1d1d1f] transition-colors text-[13px] font-normal">
            Shop
          </a>
          <a href="#story" className="text-[#1d1d1f]/[0.8] hover:text-[#1d1d1f] transition-colors text-[13px] font-normal">
            About us
          </a>
          <a href="#why-othello" className="text-[#1d1d1f]/[0.8] hover:text-[#1d1d1f] transition-colors text-[13px] font-normal">
            Service &amp; FAQ
          </a>
        </div>
        <a
          href="#contact"
          className="flex items-center gap-1 text-[#1d1d1f]/80 hover:text-[#1d1d1f] transition-colors active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
            <path d="M3 6h18"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </a>
      </div>
    </nav>
  );
}