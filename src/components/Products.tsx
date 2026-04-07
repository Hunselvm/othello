import Image from "next/image";

export default function Products() {
  return (
    <section id="products" className="py-32 bg-white">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f]">
            Signature Finishes.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Product 1: The Monolith */}
          <div className="group flex flex-col items-center text-center">
            <div className="bg-[#f5f5f7] aspect-square w-full rounded-2xl overflow-hidden mb-8 flex items-center justify-center p-12 transition-all">
              <Image
                src="/assets/img-1535.jpg"
                alt="The Monolith Grinder"
                width={600}
                height={600}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h3 className="text-2xl font-bold text-[#1d1d1f] mb-1">The Monolith</h3>
            <p className="text-[#86868b] mb-4 font-normal">Space Gray &amp; Borosilicate Glass</p>
            <a href="#contact" className="bg-[#0071e3] text-white px-6 py-2 rounded-full text-sm font-normal hover:bg-[#0077ed] transition-colors">
              Shop
            </a>
          </div>

          {/* Product 2: The Onyx */}
          <div className="group flex flex-col items-center text-center">
            <div className="bg-black aspect-square w-full rounded-2xl overflow-hidden mb-8 flex items-center justify-center p-12 transition-all">
              <Image
                src="/assets/img-1857.jpg"
                alt="The Onyx Grinder"
                width={600}
                height={600}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 brightness-90 contrast-125"
              />
            </div>
            <h3 className="text-2xl font-bold text-[#1d1d1f] mb-1">The Onyx</h3>
            <p className="text-[#86868b] mb-4 font-normal">Midnight Black Matte Finish</p>
            <a href="#contact" className="bg-[#0071e3] text-white px-6 py-2 rounded-full text-sm font-normal hover:bg-[#0077ed] transition-colors">
              Shop
            </a>
          </div>

          {/* Product 3: The Chrome */}
          <div className="group flex flex-col items-center text-center">
            <div className="bg-[#e8e8ed] aspect-square w-full rounded-2xl overflow-hidden mb-8 flex items-center justify-center p-12 transition-all">
              <Image
                src="/assets/img-1881.jpg"
                alt="The Chrome Grinder"
                width={600}
                height={600}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h3 className="text-2xl font-bold text-[#1d1d1f] mb-1">The Chrome</h3>
            <p className="text-[#86868b] mb-4 font-normal">Brushed Aircraft-Grade Aluminum</p>
            <a href="#contact" className="bg-[#0071e3] text-white px-6 py-2 rounded-full text-sm font-normal hover:bg-[#0077ed] transition-colors">
              Shop
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
