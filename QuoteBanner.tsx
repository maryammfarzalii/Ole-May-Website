export default function QuoteBanner() {
  return (
    <section className="py-20 bg-white border-b border-gray-100 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-ole-red/5 pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-96 h-96 rounded-full bg-ole-red/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="text-ole-red/20 text-8xl font-heading font-black leading-none mb-4 select-none">
          &ldquo;
        </div>
        <blockquote className="font-heading font-normal text-xl md:text-2xl text-ole-dark leading-relaxed mb-6 italic">
          A good soccer coach takes his love for the game and instills it in
          you...His payoff is the smile he sees on your face after you have
          reached your goal.
        </blockquote>
        <div className="flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-ole-red/50" />
          <span className="text-ole-red font-heading font-semibold text-sm uppercase tracking-widest">
            Ottmar Hitzfeld
          </span>
          <div className="h-px w-10 bg-ole-red/50" />
        </div>
      </div>
    </section>
  );
}
