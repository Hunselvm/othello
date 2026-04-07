export default function Problem() {
  return (
    <section id="why-othello" className="py-24 md:py-40 section-padding">
      <div className="max-w-5xl mx-auto space-y-20">

        {/* WHY section */}
        <div className="text-center space-y-10">
          <div className="reveal">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase bg-red-500/10 text-red-400/60 border border-red-500/10">
              2 Years of Testing
            </span>
          </div>

          <h2 className="reveal text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Why you keep having to buy<br className="hidden sm:block" /> new grinders?
          </h2>

          <p className="reveal text-lg text-white/30 max-w-xl mx-auto">
            Based on research, enquêtes, Reddit and negative reviews
          </p>
        </div>

        {/* Problems grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <ProblemCard
            title="Jamming and clogging"
            description="Frequent build up which makes grinding hard and cleaning a pain in the ass"
          />
          <ProblemCard
            title="Wear over time"
            description="Over time the grinder deteriorates, especially annoying when traveling"
          />
          <ProblemCard
            title="Inconsistent grind"
            description="Smaller and bigger parts grinded so the joint creates an uneven high"
          />
          <ProblemCard
            title="Loss of performance"
            description="It will stop performing or parts decline, which makes you buy a new one"
          />
        </div>

        {/* Solution */}
        <div className="mt-20 space-y-10 text-center">
          <h3 className="reveal text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            How did we solve<br className="hidden sm:block" />
            <span className="text-white/40"> these problems?</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <SolutionCard
              title="Ball bearing mechanism"
              description="The aluminium parts don&apos;t touch, effortless grinding"
            />
            <SolutionCard
              title="Easy to clean"
              description="Minimal build up and since it&apos;s made from aluminium it&apos;s easy to clean"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="reveal rounded-2xl bg-red-500/5 border border-red-500/10 p-8 space-y-3">
      <h4 className="text-xl font-semibold text-red-300/80">{title}</h4>
      <p className="text-white/30 leading-relaxed">{description}</p>
    </div>
  );
}

function SolutionCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="reveal rounded-2xl bg-green-500/5 border border-green-500/10 p-8 space-y-3">
      <h4 className="text-xl font-semibold text-green-300/80">{title}</h4>
      <p className="text-white/30 leading-relaxed">{description}</p>
    </div>
  );
}
