import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-stretch overflow-hidden pt-20"
      style={{ background: "linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)" }}>

      {/* Subtle red left accent */}
      <div className="absolute top-0 left-0 w-1 h-full bg-ole-red z-10 hidden lg:block" />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT — Text content */}
        <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-20 py-16 lg:py-0">

          {/* Main heading */}
          <div className="mb-6">
            <h1 className="font-heading leading-none uppercase tracking-widest">
              {/* Ole — large, bold, red */}
              <span className="block text-7xl sm:text-8xl lg:text-9xl xl:text-[10rem] text-ole-red font-bold">
                Ole
              </span>
              {/* Football Academy — smaller, regular, muted */}
              <span className="block text-2xl sm:text-3xl lg:text-4xl text-ole-dark/55 font-normal mt-2 tracking-[0.15em]">
                Football Academy
              </span>
            </h1>
          </div>

          {/* Red divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-0.5 w-16 bg-ole-red" />
            <div className="h-2 w-2 rounded-full bg-ole-red" />
            <div className="h-0.5 w-16 bg-ole-red" />
          </div>

          {/* Flags */}
          <div className="flex items-center gap-6 mb-10">
            <div className="flex flex-col items-center gap-1.5">
              <Image
                src="https://olefk.com/wp-content/uploads/2020/07/serbia-falg-png.png"
                alt="Serbia"
                width={52}
                height={34}
                className="rounded shadow-sm"
              />
              <span className="text-ole-gray/70 text-xs uppercase tracking-widest">Serbia</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Image
                src="https://olefk.com/wp-content/uploads/2020/07/barhain-flag-png.png"
                alt="Bahrain"
                width={52}
                height={34}
                className="rounded shadow-sm"
              />
              <span className="text-ole-gray/70 text-xs uppercase tracking-widest">Bahrain</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Image
                src="https://olefk.com/wp-content/uploads/2022/05/ivory-coast-flag-png.png"
                alt="Côte d'Ivoire"
                width={52}
                height={34}
                className="rounded shadow-sm"
              />
              <span className="text-ole-gray/70 text-xs uppercase tracking-widest">
                Côte d&apos;Ivoire
              </span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-ole-red text-white font-heading font-semibold uppercase tracking-widest text-sm px-10 py-4 hover:bg-red-700 transition-colors duration-200"
            >
              Book Now
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center border-2 border-ole-dark text-ole-dark font-heading font-semibold uppercase tracking-widest text-sm px-10 py-4 hover:bg-ole-dark hover:text-white transition-colors duration-200"
            >
              Our Services
            </Link>
          </div>
        </div>

        {/* RIGHT — Kid image, no gradient */}
        <div className="relative hidden lg:block">
          <Image
            src="/kid.png"
            alt="Ole Football Academy Player"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-8 bg-ole-gray/30" />
        <div className="w-2 h-2 rounded-full bg-ole-gray/30" />
      </div>
    </section>
  );
}
