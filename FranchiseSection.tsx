import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FranchiseSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-ole-red opacity-20" />
            <Image
              src="https://olefk.com/wp-content/uploads/2024/01/map-ole1.jpg"
              alt="Ole Global Map"
              width={640}
              height={480}
              className="relative z-10 w-full h-auto shadow-xl object-cover"
            />
          </div>

          {/* Content — all elements consistently left-aligned */}
          <div className="flex flex-col gap-6">
            <span className="text-ole-red font-heading font-bold text-xs uppercase tracking-[0.2em]">
              Franchise Opportunity
            </span>

            <div>
              <h2 className="font-heading font-black text-3xl md:text-4xl uppercase tracking-wide text-ole-dark leading-tight mb-4">
                Have Your Own Ole Branch
              </h2>
              <div className="flex items-center gap-2">
                <div className="h-0.5 w-10 bg-ole-red" />
                <div className="h-1.5 w-1.5 rounded-full bg-ole-red" />
                <div className="h-0.5 w-10 bg-ole-red" />
              </div>
            </div>

            <p className="text-ole-gray text-lg leading-relaxed">
              Have Ole Football Academy experience in your city, new branch
              opportunities are available worldwide, including Bahrain.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-ole-red text-white font-heading font-bold uppercase tracking-widest text-sm px-10 py-4 hover:bg-red-700 transition-colors duration-200"
              >
                Apply Now
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border-2 border-ole-dark text-ole-dark font-heading font-bold uppercase tracking-widest text-sm px-10 py-4 hover:bg-ole-dark hover:text-white transition-colors duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
