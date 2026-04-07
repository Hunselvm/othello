import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center bg-[#f5f5f7] overflow-hidden pt-20">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-16">
          {/* Text — left-aligned, off-center */}
          <div className="space-y-8 md:text-left">
            <span className="text-[#86868b] text-xs font-medium uppercase tracking-[0.2em]">
              The Othello Twist
            </span>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold text-[#1d1d1f] tracking-tighter leading-[1.02]">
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
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Product — right-aligned with subtle float */}
          <div className="w-full flex justify-center md:justify-end">
            <div className="relative w-full max-w-xl md:max-w-none md:w-[720px]">
              <div className="absolute inset-0 z-10 pointer-events-none [background:radial-gradient(ellipse_at_center,transparent_40%,#f5f5f7_82%)]" />
              <Image
                src="/assets/grinder-hero.png"
                alt="Othello Twist Grinder"
                width={720}
                height={720}
                className="object-contain w-full h-auto drop-shadow-2xl"
                priority
                sizes="(max-width: 768px) 100vw, 720px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}