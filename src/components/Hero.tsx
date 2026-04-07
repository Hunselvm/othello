import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 overflow-hidden bg-[#f5f5f7]">
      <div className="container mx-auto px-6 text-center z-10 flex flex-col items-center">
        {/* Text */}
        <div className="space-y-4 max-w-3xl mb-10">
          <span className="text-[#1d1d1f] font-semibold tracking-tight text-xl">The Othello Twist.</span>
          <h1 className="text-5xl md:text-7xl font-bold text-[#1d1d1f] tracking-tight leading-[1.05]">
            The last grinder<br />you&apos;ll ever own.
          </h1>
          <p className="text-[#86868b] text-xl md:text-2xl mt-6 font-normal tracking-tight">
            Precision engineering meets aesthetic perfection. Designed for those who appreciate the ritual.
          </p>
        </div>

        {/* Hero image */}
        <div className="w-full max-w-2xl px-4">
          <Image
            src="/assets/grinder-hero.png"
            alt="Othello Twist Grinder"
            width={800}
            height={800}
            className="object-contain w-full h-auto"
            priority
          />
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
          <a href="#contact" className="bg-[#1d1d1f] text-white px-10 py-3 rounded-full font-normal tracking-tight text-lg hover:bg-[#1d1d1f]/90 transition-colors">
            Buy
          </a>
          <a href="#features" className="text-[#1d1d1f] flex items-center gap-1 font-normal tracking-tight text-xl hover:text-[#1d1d1f]/70 transition-colors">
            Learn more
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
