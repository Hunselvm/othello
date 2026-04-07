import Image from "next/image";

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

export default function Features() {
  return (
    <section id="features" className="py-32 bg-[#f5f5f7]">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div
          className="text-center mb-16 md:mb-20 reveal"
          style={{ "--index": 0 } as React.CSSProperties}
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-[#1d1d1f] mb-5">
            Masterful engineering.
          </h2>
          <p className="text-[#86868b] text-lg max-w-xl mx-auto">
            Every component is machined with micron-level accuracy.
          </p>
        </div>

        {/* Horizontal scroll on mobile, 4-col grid on desktop */}
        <div className="flex gap-5 md:gap-6 overflow-x-auto md:overflow-visible md:grid md:grid-cols-4 snap-x snap-mandatory pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 scrollbar-hide">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group flex-shrink-0 w-[280px] md:w-auto snap-center reveal"
              style={{ "--index": i + 1 } as React.CSSProperties}
            >
              {/* Image container */}
              <div className="relative aspect-[3/4] w-full rounded-[1.25rem] overflow-hidden bg-[#1d1d1f] mb-5 border border-black/[0.04] shadow-sm">
                <Image
                  src={f.image}
                  alt={f.imageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 280px, 25vw"
                />

                {/* Subtle vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />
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
          ))}
        </div>
      </div>
    </section>
  );
}
