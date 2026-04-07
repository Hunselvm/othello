"use client";

import Image from "next/image";

const productsLeft = [
  {
    name: "A magnetic Lid",
    subtitle: "Space Gray &amp; Borosilicate Glass",
    image: "/assets/grinder-scene-1.webp",
    bg: "bg-[#f5f5f7]",
    imgCls: "drop-shadow-2xl",
  },
  {
    name: "Ball bearing grinding mechanism",
    subtitle: "Polished Titanium — Limited Run",
    image: "/assets/grinder-scene-2.webp",
    bg: "bg-[#e8e8ed]",
    imgCls: "opacity-60",
  },
];

const productsRight = [
  {
    name: "Plexiglas",
    subtitle: "Midnight Black Matte Finish",
    image: "/assets/grinder-scene-3.webp",
    bg: "bg-[#111]",
    imgCls: "drop-shadow-lg",
  },
  {
    name: "Kiefcatcher",
    subtitle: "Brushed Aircraft-Grade Aluminum",
    image: "/assets/grinder-scene-4.webp",
    bg: "bg-[#e8e8ed]",
    imgCls: "",
  },
];

function ProductBlock({ name, subtitle, image, bg, imgCls, variant, index }: {
  name: string; subtitle: string; image: string; bg: string; imgCls: string; variant: 'large' | 'compact'; index: number
}) {
  return (
    <div className={`group flex flex-col items-center text-center reveal`} style={{ "--index": index } as React.CSSProperties}>
      <div className={`${bg} aspect-square w-full rounded-[1.5rem] overflow-hidden mb-6 flex items-center justify-center p-8 transition-all duration-500 border border-black/[0.04] ${variant === 'compact' ? 'max-w-[280px] mx-auto' : ''}`}>
        <Image
          src={image}
          alt={name}
          width={480}
          height={480}
          className={`w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ${imgCls}`}
        />
      </div>
      <h3 className={`font-semibold tracking-tight text-[#1d1d1f] mb-0.5 ${variant === 'compact' ? 'text-lg' : 'text-xl'}`}>{name}</h3>
      <p className={`text-[#86868b] mb-4 font-normal ${variant === 'compact' ? 'text-xs' : 'text-[13px]'}`}>{subtitle}</p>
      <a
        href="#contact"
        className="bg-[#c9a866] text-white px-6 py-2 rounded-full text-[13px] font-medium tracking-tight hover:bg-[#b8974f] active:scale-[0.98] transition-all duration-300"
      >
        Pre-order
      </a>
    </div>
  );
}

export default function Products() {
  return (
    <section id="products" className="py-32 bg-white">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 reveal" style={{ "--index": 0 } as React.CSSProperties}>
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-normal text-[#1d1d1f]">
            Signature finishes.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {/* Left: 2 products stacked */}
          <div className="flex flex-col gap-8">
            {productsLeft.map((p, i) => (
              <ProductBlock key={p.name} {...p} variant={i === 0 ? 'large' : 'compact'} index={i + 1} />
            ))}
          </div>

          {/* Right: 2 products stacked */}
          <div className="flex flex-col gap-8">
            {productsRight.map((p, i) => (
              <ProductBlock key={p.name} {...p} variant={i === 0 ? 'compact' : 'large'} index={i + 3} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
