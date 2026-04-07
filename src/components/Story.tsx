export default function Story() {
  return (
    <section className="py-40 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-20 items-start">
          {/* Small editorial metadata */}
          <div className="space-y-6 reveal" style={{ "--index": 0 } as React.CSSProperties}>
            <span className="text-[#666] text-xs font-medium uppercase tracking-[0.2em] block">The Origin</span>
            <div className="w-10 h-px bg-[#333]"></div>
            <p className="text-[#666] text-[13px] leading-relaxed">
              Delft, 2024<br />
              Engineering Lab &nbsp;7
            </p>
          </div>

          {/* Main story */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter leading-[1.05] reveal" style={{ "--index": 1 } as React.CSSProperties}>
              Machined to<br />perfection.
            </h2>

            <div className="space-y-6 text-[#86868b] text-lg leading-relaxed max-w-[50ch]">
              <p className="reveal" style={{ "--index": 2 } as React.CSSProperties}>
                Born from frustration with plastic components and inconsistent grinds, we built something in an engineering lab with one mission: to make the last manual grinder you'll ever buy.
              </p>
              <p className="reveal" style={{ "--index": 3 } as React.CSSProperties}>
                No shortcuts. No compromise. Just pure mechanical excellence — precision-machined aluminum, borosilicate glass, and stainless steel. Nothing else.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white hover:text-[#c9a866] transition-colors group text-[15px] font-medium active:scale-[0.98]"
            >
              Read the manifesto
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}