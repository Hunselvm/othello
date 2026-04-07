"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";

const features = [
  {
    title: "See-through design",
    description:
      "Borosilicate glass body lets you watch the grind in real time. Know exactly when it's done.",
    image: "/assets/img-1535.jpg",
    imageAlt: "Othello grinder with transparent borosilicate glass body",
  },
  {
    title: "Magnetic lid",
    description:
      "Rare-earth magnets keep contents exactly where they belong. No spills, no stress.",
    image: "/assets/img-1499.jpg",
    imageAlt: "Othello grinder with magnetic lid open",
  },
  {
    title: "Ball-bearing mechanism",
    description:
      "Ultra-smooth, low-friction rotation for effortless grinding every time.",
    image: "/assets/img-1857.jpg",
    imageAlt: "Close-up of ball-bearing grinding mechanism",
  },
  {
    title: "80-micron screen",
    description:
      "Stainless steel kief catcher designed to capture every last micron of potency.",
    image: "/assets/img-1881.jpg",
    imageAlt: "80-micron stainless steel kief screen close-up",
  },
];

function FeatureCard({
  f,
  index,
}: {
  f: (typeof features)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <div
      className="flex-shrink-0 w-[280px] md:w-auto snap-center reveal"
      style={{ "--index": index + 1 } as React.CSSProperties}
    >
      {/* Wrapper with perspective context */}
      <div className="relative">
        {/* Dynamic shadow — separate from card so no filter on the image */}
        <div
          aria-hidden
          className="absolute inset-3 rounded-[1.25rem]"
          style={{
            background: "rgba(0,0,0,0.22)",
            filter: `blur(${hovered ? 24 : 12}px)`,
            transform: hovered
              ? `translate(${tilt.x * 12}px, ${tilt.y * 8 + 6}px) scale(0.96)`
              : "translate(0px, 4px) scale(0.96)",
            transition: hovered
              ? "transform 120ms linear, filter 120ms linear, opacity 300ms ease"
              : "transform 600ms cubic-bezier(0.32,0.72,0,1), filter 600ms cubic-bezier(0.32,0.72,0,1), opacity 600ms ease",
            opacity: hovered ? 0.65 : 0.2,
            zIndex: 0,
          }}
        />

        {/* Card */}
        <div
          ref={cardRef}
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative aspect-[3/4] w-full rounded-[1.25rem] overflow-hidden bg-[#1d1d1f] mb-5 border border-black/[0.04]"
          style={{
            transform: hovered
              ? `perspective(800px) rotateY(${tilt.x * 8}deg) rotateX(${-tilt.y * 5}deg) scale(1.04)`
              : "perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)",
            transition: hovered
              ? "transform 120ms linear"
              : "transform 600ms cubic-bezier(0.32,0.72,0,1)",
            willChange: "transform",
            zIndex: 1,
          }}
        >
          <Image
            src={f.image}
            alt={f.imageAlt}
            fill
            className="object-cover transition-transform duration-700 ease-out"
            style={{
              transform: hovered ? "scale(1.06)" : "scale(1)",
              transition: "transform 700ms ease-out",
            }}
            sizes="(max-width: 768px) 280px, 25vw"
          />

          {/* Subtle vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />

        </div>
      </div>

      {/* Text below image */}
      <div className="px-1">
        <h3 className="text-lg md:text-xl font-semibold tracking-tight text-[#1d1d1f] mb-1.5">
          {f.title}
        </h3>
        <p className="text-sm leading-relaxed text-[#86868b]">
          {f.description}
        </p>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="py-32 bg-[#f5f5f7]">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div
          className="text-center mb-16 md:mb-20 reveal"
          style={{ "--index": 0 } as React.CSSProperties}
        >
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-normal text-[#1d1d1f] mb-5">
            Masterful engineering.
          </h2>
          <p className="text-[#86868b] text-lg max-w-xl mx-auto">
            Every component is machined with micron-level accuracy.
          </p>
        </div>

        {/* Horizontal scroll on mobile, 4-col grid on desktop */}
        <div className="flex gap-5 md:gap-6 overflow-x-auto md:overflow-visible md:grid md:grid-cols-4 snap-x snap-mandatory pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 scrollbar-hide">
          {features.map((f, i) => (
            <FeatureCard key={f.title} f={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
