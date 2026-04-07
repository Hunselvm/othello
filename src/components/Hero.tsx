"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const scenes = [
  {
    src: "/assets/grinder-hero.png",
    alt: "Othello Twist — assembled",
    label: "Assembled",
    index: "01",
    fit: "contain" as "contain" | "cover",
  },
  {
    src: "/assets/grinder-open.png",
    alt: "Othello Twist — open view",
    label: "Open",
    index: "02",
    fit: "contain" as "contain" | "cover",
  },
  {
    src: "/assets/grinder-scene-2.png",
    alt: "Othello Twist — glass catch",
    label: "Glass catch",
    index: "03",
    fit: "contain" as "contain" | "cover",
  },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  // Pixel height so measurement is always precise
  const [containerPx, setContainerPx] = useState(0);

  // Set container height after first paint — avoids dvh/vh measurement quirks
  useEffect(() => {
    const update = () => setContainerPx(window.innerHeight * (scenes.length + 1));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Each scene occupies exactly one viewport-height of scroll
      const scrolledPx = Math.max(0, -rect.top);
      const viewH = window.innerHeight;
      if (scrolledPx > 20) setScrolled(true);

      const raw = Math.floor(scrolledPx / viewH);
      const newIndex = Math.min(scenes.length - 1, raw);

      if (newIndex !== activeRef.current) {
        setPrevIndex(activeRef.current);
        setActiveIndex(newIndex);
        activeRef.current = newIndex;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // After the outgoing image has faded (opacity 0), snap it back to "ready above"
  // — invisible so the snap is never seen
  useEffect(() => {
    if (prevIndex === null) return;
    const t = setTimeout(() => setPrevIndex(null), 850);
    return () => clearTimeout(t);
  }, [prevIndex]);

  return (
    /* Tall scroll container — each scene occupies 1 viewport of scroll travel */
    <div
      ref={containerRef}
      className="relative"
      style={{ height: containerPx > 0 ? containerPx : `${(scenes.length + 1) * 100}vh` }}
    >
      <section
        className="sticky top-0 min-h-[100dvh] flex items-center bg-[#f5f5f7]"
        style={{ overflow: "clip" }} /* clip doesn't break sticky unlike hidden */
      >
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-16">

            {/* ── Text ──────────────────────────────────────────── */}
            <div className="space-y-8 md:text-left order-2 md:order-1 pt-20">
              <span className="text-[#86868b] text-xs font-medium uppercase tracking-[0.2em]">
                The Othello Twist
              </span>

              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-normal text-[#1d1d1f] tracking-normal leading-[1.05]">
                The last grinder you&apos;ll ever own.
              </h1>

              <p className="text-[#86868b] text-lg md:text-xl font-normal leading-relaxed max-w-[40ch]">
                Precision-machined in borosilicate glass and aircraft-grade aluminum. No plastic. No compromise.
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

            {/* ── Image carousel ────────────────────────────────── */}
            <div className="w-full flex justify-center md:justify-end order-1 md:order-2 pt-20 pb-8">
              <div className="relative w-full max-w-xl md:max-w-none md:w-[560px] lg:w-[680px]">

                {/* Scene label */}
                <div
                  className="absolute top-0 right-0 z-20 flex items-center gap-2"
                  style={{
                    opacity: scrolled ? 1 : 0,
                    transition: "opacity 600ms cubic-bezier(0.32,0.72,0,1)",
                  }}
                >
                  <span className="text-[#1d1d1f]/40 text-[11px] font-medium uppercase tracking-[0.18em]">
                    {scenes[activeIndex].index}
                  </span>
                  <span className="w-4 h-px bg-[#1d1d1f]/20" />
                  <span className="text-[#1d1d1f]/60 text-[11px] font-medium uppercase tracking-[0.18em]">
                    {scenes[activeIndex].label}
                  </span>
                </div>

                {/* Radial vignette — only for cover images where edge-blending makes sense */}
                <div
                  className="absolute inset-0 z-10 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse at center, transparent 38%, #f5f5f7 80%)",
                    opacity: scenes[activeIndex].fit === "cover" ? 1 : 0,
                    transition: "opacity 600ms cubic-bezier(0.4,0,0.2,1)",
                  }}
                />

                {/* Image stack — all scenes occupy the same slot */}
                <div className="relative w-full aspect-square">
                  {scenes.map((scene, i) => {
                    const isActive = i === activeIndex;
                    const isPrev = i === prevIndex;

                    // Active  → scale 1.00  opacity 1  (settled, facing viewer)
                    // Outgoing→ scale 0.84  opacity 0  (retreating back through screen)
                    // Waiting → scale 1.18  opacity 0  (hovering in front, ready to push in)
                    const scale = isActive ? 1 : isPrev ? 0.90 : 1.08;
                    const opacity = isActive ? 1 : 0;

                    // Incoming: expo-out spring feel, opacity trails slightly behind
                    // Outgoing: fast ease-in so it gets out of the way quickly
                    // Waiting:  no transition — snap is invisible at opacity 0
                    const transition = isActive
                      ? "transform 1000ms cubic-bezier(0.16,1,0.3,1), opacity 750ms 60ms cubic-bezier(0.4,0,0.2,1)"
                      : isPrev
                      ? "transform 650ms cubic-bezier(0.4,0,0.8,0.6), opacity 450ms cubic-bezier(0.4,0,0.6,1)"
                      : "none";

                    return (
                      <div
                        key={scene.src}
                        className="absolute inset-0"
                        style={{
                          transform: `scale(${scale})`,
                          opacity,
                          zIndex: isActive ? 2 : isPrev ? 1 : 0,
                          willChange: "transform, opacity",
                          transition,
                        }}
                      >
                        <Image
                          src={scene.src}
                          alt={scene.alt}
                          fill
                          className={[
                            scene.fit === "cover"
                              ? "object-cover rounded-[2rem]"
                              : "object-contain drop-shadow-2xl",
                          ].join(" ")}
                          priority
                          sizes="(max-width: 768px) 100vw, 680px"
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Progress pip row */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-[7px]">
                  {scenes.map((_, i) => (
                    <div
                      key={i}
                      className="rounded-full bg-[#1d1d1f]"
                      style={{
                        width: i === activeIndex ? 18 : 5,
                        height: 5,
                        opacity: i === activeIndex ? 0.65 : 0.18,
                        transition: "width 500ms cubic-bezier(0.32,0.72,0,1), opacity 500ms cubic-bezier(0.32,0.72,0,1)",
                      }}
                    />
                  ))}
                </div>

                {/* Scroll hint — fades once user starts scrolling */}
                <div
                  className="absolute -bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
                  style={{
                    opacity: scrolled ? 0 : 0.38,
                    transform: scrolled ? "translateY(6px)" : "translateY(0)",
                    transition: "opacity 600ms cubic-bezier(0.32,0.72,0,1), transform 600ms cubic-bezier(0.32,0.72,0,1)",
                  }}
                >
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#1d1d1f]">
                    Scroll
                  </span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="animate-bounce">
                    <path
                      d="M7 1v12M1 7l6 6 6-6"
                      stroke="#1d1d1f"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
