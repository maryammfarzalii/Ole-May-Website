import Image from "next/image";
import { MapPin } from "lucide-react";

const LOCATIONS = ["Serbia", "Bahrain", "Côte d'Ivoire"];

const QUICK_STATS = [
  { value: "450+", label: "Players Enrolled" },
  { value: "12+", label: "Years Experience" },
  { value: "4", label: "Local Locations" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="text-center mb-14">
          <span className="inline-block text-ole-red font-heading font-bold text-xs uppercase tracking-[0.2em] mb-3">
            Who We Are
          </span>
          <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-wide text-ole-dark">
            About Us
          </h2>
          <div className="mt-5 flex items-center justify-center gap-2">
            <div className="h-0.5 w-10 bg-ole-red" />
            <div className="h-1.5 w-1.5 rounded-full bg-ole-red" />
            <div className="h-0.5 w-10 bg-ole-red" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Image column */}
          <div className="space-y-6">
            <div className="relative">
              {/* Red accent frame */}
              <div className="absolute -top-3 -left-3 w-full h-full border-2 border-ole-red/20 rounded-lg" />
              <Image
                src="https://olefk.com/wp-content/uploads/2020/07/About_Us-1.jpg"
                alt="About Ole Football Academy"
                width={640}
                height={480}
                className="relative z-10 w-full h-auto rounded-lg object-cover shadow-xl"
              />
            </div>

            {/* Quick stats row */}
            <div className="grid grid-cols-3 gap-4">
              {QUICK_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-ole-light border-t-2 border-ole-red p-4 text-center"
                >
                  <p className="font-heading font-black text-2xl text-ole-red leading-none">
                    {stat.value}
                  </p>
                  <p className="text-ole-gray text-xs mt-1 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Text column */}
          <div className="flex flex-col gap-6">
            {/* Body paragraphs */}
            <div className="space-y-5 text-ole-gray leading-relaxed text-[1.05rem]">
              <p>
                Ole, originally from Serbia, is a one of a kind sports academy
                brought to the Kingdom of Bahrain.
              </p>
              <p>
                Derived with its vision, mission, and values, Ole strives to
                provide and bring the international football experience to
                children under the supervision of experienced Professional
                coaches and crew.
              </p>
              <p>
                Ole promotes team spirit and team building among the youngsters
                in a family oriented environment and to embed the notion of
                respect and responsibility with the youngster.
              </p>
              <p className="font-heading font-bold text-ole-dark text-lg border-l-4 border-ole-red pl-4">
                Football is not just about winning it is about having fun!
              </p>
            </div>

            {/* Locations */}
            <div>
              <p className="text-xs font-heading font-bold uppercase tracking-widest text-ole-gray mb-3">
                Our Locations
              </p>
              <div className="flex flex-wrap gap-2">
                {LOCATIONS.map((loc) => (
                  <span
                    key={loc}
                    className="inline-flex items-center gap-1.5 border border-ole-red text-ole-red font-heading font-semibold text-xs uppercase tracking-wider px-3 py-2"
                  >
                    <MapPin size={11} />
                    {loc}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
