import Image from "next/image";

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
    title: "See-through design",
    description: "Know exactly what you've grinded. No more opening and checking mid-process.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v20"/>
        <path d="M5 8h14"/>
        <path d="M5 16h14"/>
      </svg>
    ),
    title: "Magnetic lid",
    description: "Powerful rare-earth magnets ensure your contents stay exactly where they belong.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
      </svg>
    ),
    title: "Ball-bearing mechanism",
    description: "Ultra-smooth, low-friction rotation for an effortless grinding experience every time.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
      </svg>
    ),
    title: "Kief catcher",
    description: "An 80-micron stainless steel screen designed to capture the ultimate high.",
  },
];

export default function Features() {
  return (
    <section className="py-32 bg-[#f5f5f7]">
      <div className="max-w-screen-xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] mb-6">
            Masterful Engineering.
          </h2>
          <p className="text-[#86868b] text-xl max-w-2xl mx-auto font-normal">
            Every component is machined with micron-level accuracy to ensure a lifetime of consistent performance.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white p-10 rounded-2xl space-y-4 flex flex-col items-start shadow-sm border border-black/5 reveal"
            >
              <div className="text-[#1d1d1f]">{f.icon}</div>
              <h3 className="text-xl font-semibold text-[#1d1d1f]">{f.title}</h3>
              <p className="text-[#86868b] leading-relaxed text-sm">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
