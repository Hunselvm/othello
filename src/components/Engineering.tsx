export default function Engineering() {
  return (
    <section id="engineering" className="py-24 md:py-40 section-padding">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        {/* Material badge */}
        <div className="reveal">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase bg-white/5 text-white/40 border border-white/10">
            Material
          </span>
        </div>

        <h2 className="reveal text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
          Made from 100% aluminium<br className="hidden sm:block" />
          <span className="text-white/40"> and strong plexiglas</span>
        </h2>

        <p className="reveal text-lg md:text-xl text-white/30 max-w-2xl mx-auto leading-relaxed">
          Built to last. No cheap parts that break after months. Every piece is
          engineered for years of effortless grinding.
        </p>

        {/* Origin badge */}
        <div className="reveal pt-6">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm text-white/50">
            <span className="text-base">🇳🇱</span>
            <span>Dutch engineering</span>
            <span className="text-white/20">—</span>
            <span className="text-base">🇩🇪</span>
            <span>German manufacturing</span>
          </div>
        </div>
      </div>
    </section>
  );
}
