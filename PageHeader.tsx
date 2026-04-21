interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="bg-ole-red pt-32 pb-16 text-center relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full bg-white/5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-wider">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-white/80 text-lg max-w-2xl mx-auto font-sans">
            {subtitle}
          </p>
        )}
        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="h-0.5 w-12 bg-white/60" />
          <div className="h-2 w-2 rounded-full bg-white" />
          <div className="h-0.5 w-12 bg-white/60" />
        </div>
      </div>
    </section>
  );
}
