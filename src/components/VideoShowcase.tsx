"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [videoReady, setVideoReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const section = sectionRef.current;
      const video = videoRef.current;
      if (!section || !video || !video.duration) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;

      // 0 when top of section hits top of viewport, 1 when bottom of section hits bottom of viewport
      const scrollable = sectionHeight - viewportHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollable));

      video.currentTime = progress * video.duration;
      setScrollProgress(progress);
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    const onLoaded = () => {
      setVideoReady(true);
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
    };

    if (video.readyState >= 1) {
      onLoaded();
    } else {
      video.addEventListener("loadedmetadata", onLoaded, { once: true });
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("loadedmetadata", onLoaded);
    };
  }, [handleScroll]);

  // Text fades out as you start scrolling, video takes over
  const textOpacity = Math.max(0, 1 - scrollProgress * 4);
  const textTranslate = scrollProgress * -60;

  return (
    <div ref={sectionRef} className="relative h-[300vh] bg-[#f5f5f7]">
      {/* Sticky viewport — pins everything */}
      <div className="sticky top-0 min-h-[100dvh] flex items-center overflow-hidden pt-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-16">
            {/* Hero text — fades out on scroll */}
            <div
              className="space-y-8 md:text-left will-change-transform"
              style={{
                opacity: textOpacity,
                transform: `translateY(${textTranslate}px)`,
              }}
            >
              <span className="text-[#86868b] text-xs font-medium uppercase tracking-[0.2em]">
                The Othello Twist
              </span>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold text-[#1d1d1f] tracking-tighter leading-[1.02]">
                The last grinder you&apos;ll ever own.
              </h1>

              <p className="text-[#86868b] text-lg md:text-xl font-normal leading-relaxed max-w-[40ch]">
                Precision-machined in borosilicate glass and aircraft-grade
                aluminum. No plastic. No compromise.
              </p>

              <div className="flex items-center gap-6 pt-2">
                <a
                  href="#contact"
                  className="bg-[#c9a866] text-white px-8 py-3 rounded-full text-[15px] font-medium tracking-tight hover:bg-[#b8974f] active:scale-[0.98] transition-all duration-300"
                >
                  Pre-order — €89
                </a>
                <a
                  href="#features"
                  className="text-[#1d1d1f] group flex items-center gap-1.5 text-[15px] font-medium tracking-tight hover:text-[#1d1d1f]/60 transition-colors active:scale-[0.98]"
                >
                  See engineering
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Product visual — starts as static image, becomes scroll-scrubbed video */}
            <div className="w-full flex justify-center md:justify-end">
              <div className="relative w-full max-w-lg md:max-w-none md:w-[560px]">
                {/* Static hero image — visible until video is ready and scrolling begins */}
                <div
                  className="transition-opacity duration-300"
                  style={{
                    opacity: videoReady && scrollProgress > 0.01 ? 0 : 1,
                  }}
                >
                  <div className="absolute inset-0 z-10 pointer-events-none [background:radial-gradient(ellipse_at_center,transparent_35%,#f5f5f7_85%)]" />
                  <Image
                    src="/assets/grinder-hero.png"
                    alt="Othello Twist Grinder"
                    width={560}
                    height={560}
                    className="object-contain w-full h-auto drop-shadow-2xl"
                    priority
                    sizes="(max-width: 768px) 100vw, 560px"
                  />
                </div>

                {/* Video layer — scrubs on scroll */}
                <video
                  ref={videoRef}
                  src="/assets/grinder-transition.mp4"
                  muted
                  playsInline
                  preload="auto"
                  className="absolute inset-0 w-full h-full object-contain drop-shadow-2xl transition-opacity duration-300"
                  style={{
                    opacity: videoReady && scrollProgress > 0.01 ? 1 : 0,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator — fades away once scrolling starts */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-500"
          style={{ opacity: scrollProgress > 0.05 ? 0 : 0.5 }}
        >
          <span className="text-[#86868b] text-[11px] uppercase tracking-[0.15em]">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-[#86868b] to-transparent" />
        </div>
      </div>
    </div>
  );
}
