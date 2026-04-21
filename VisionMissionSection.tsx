import Image from "next/image";
import SectionHeader from "@/components/shared/SectionHeader";

export default function VisionMissionSection() {
  return (
    <section className="py-20 lg:py-28 bg-ole-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Our Direction"
          title="Vision & Mission"
          subtitle="Guided by a clear purpose — developing future champions on and off the pitch."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="bg-white p-10 relative overflow-hidden group hover:shadow-xl transition-shadow duration-300 border border-gray-100 border-l-4 border-l-ole-red">
            <div className="mb-6">
              <div className="w-14 h-14 bg-ole-red flex items-center justify-center mb-4">
                <Image
                  src="https://olefk.com/wp-content/uploads/2020/07/ole-logo-white.png"
                  alt="Ole"
                  width={40}
                  height={28}
                  className="object-contain"
                />
              </div>
              <h3 className="font-heading font-black text-2xl uppercase tracking-wider text-ole-dark mb-2">
                Vision
              </h3>
              <div className="h-0.5 w-10 bg-ole-red" />
            </div>
            <p className="text-ole-gray leading-relaxed text-[1.05rem]">
              To be the industry leading sports Academy in the region, fueled by
              values that inspire youngsters enjoyment and wellness.
            </p>
          </div>

          {/* Mission Card */}
          <div className="bg-white p-10 relative overflow-hidden group hover:shadow-xl transition-shadow duration-300 border border-gray-100 border-l-4 border-l-ole-red">
            <div className="mb-6">
              <div className="w-14 h-14 bg-ole-red flex items-center justify-center mb-4">
                <Image
                  src="https://olefk.com/wp-content/uploads/2020/07/ole-logo-white.png"
                  alt="Ole"
                  width={40}
                  height={28}
                  className="object-contain"
                />
              </div>
              <h3 className="font-heading font-black text-2xl uppercase tracking-wider text-ole-dark mb-2">
                Mission
              </h3>
              <div className="h-0.5 w-10 bg-ole-red" />
            </div>
            <p className="text-ole-gray leading-relaxed text-[1.05rem]">
              Train & develop youngsters to play football at an international
              level under the supervision of experienced coaches.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
