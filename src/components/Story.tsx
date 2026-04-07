export default function Story() {
  return (
    <section id="story" className="py-40 bg-black text-white overflow-hidden relative">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-10 relative z-10">
        <span className="text-[#86868b] font-semibold tracking-tight text-xl">The Story</span>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
          Machined to Perfection.
        </h2>
        <p className="text-[#86868b] text-xl md:text-2xl font-normal leading-relaxed max-w-3xl mx-auto">
          Born from a frustration with plastic components and inconsistent grinds, Othello Twist was created in an engineering lab with one mission: to build the last manual grinder you&apos;ll ever buy. No shortcuts. No compromise. Just pure mechanical excellence.
        </p>
        <div className="pt-4">
          <a
            href="#contact"
            className="text-white hover:underline flex items-center gap-1 mx-auto font-normal tracking-tight text-xl"
          >
            Read the manifesto
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
