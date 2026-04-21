import Image from "next/image";
import YouTubeEmbed from "@/components/shared/YouTubeEmbed";

export default function PhilosophySection() {
  return (
    <>
      {/* Philosophy Banner — red background */}
      <section className="py-20 lg:py-28 bg-ole-red relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-white/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/10" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Title logo decoration */}
          <div className="flex justify-center mb-6">
            <Image
              src="https://olefk.com/wp-content/uploads/2017/05/title-logo.png"
              alt="Ole"
              width={80}
              height={80}
              className="opacity-70 brightness-0 invert"
            />
          </div>

          <span className="text-white/70 font-heading font-bold text-xs uppercase tracking-[0.25em] block mb-4">
            Ole Philosophy
          </span>

          <blockquote className="font-heading font-black text-2xl md:text-3xl text-white leading-relaxed mb-8">
            &ldquo;OLE prides itself in providing a family oriented environment,
            building a strong sense of respect, responsibility and
            professionalism amongst its players and its community.&rdquo;
          </blockquote>

          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-white/40" />
            <p className="font-heading font-black text-xl text-white uppercase tracking-[0.3em]">
              People • Passion • Pride
            </p>
            <div className="h-px w-16 bg-white/40" />
          </div>
        </div>
      </section>

      {/* Videos section */}
      <section className="py-20 bg-ole-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-ole-red font-heading font-bold text-xs uppercase tracking-[0.2em] block mb-3">
              Watch &amp; Learn
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl uppercase tracking-wide text-ole-dark">
              Ole in Action
            </h2>
            <div className="mt-5 flex items-center justify-center gap-2">
              <div className="h-0.5 w-10 bg-ole-red" />
              <div className="h-1.5 w-1.5 rounded-full bg-ole-red" />
              <div className="h-0.5 w-10 bg-ole-red" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <YouTubeEmbed
              videoId="2DO5JkTP0KI"
              poster="https://olefk.com/wp-content/uploads/2020/08/ole-poster-1.jpg"
              title="Ole Football Academy Video 1"
            />
            <YouTubeEmbed
              videoId="N8KUe7aBMUc"
              poster="https://olefk.com/wp-content/uploads/2020/08/poster-for-2nd-video.jpg"
              title="Ole Football Academy Video 2"
            />
          </div>
        </div>
      </section>
    </>
  );
}
