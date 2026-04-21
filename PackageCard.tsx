import Image from "next/image";
import Link from "next/link";

interface PackageCardProps {
  title: string;
  image: string;
}

export default function PackageCard({ title, image }: PackageCardProps) {
  return (
    <div className="group relative overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-ole-red">
      {/* Image */}
      <div className="relative w-full aspect-[7/5] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
      </div>

      {/* Label */}
      <div className="p-5 text-center border-t-2 border-ole-red bg-white group-hover:bg-ole-red transition-colors duration-300">
        <h3 className="font-heading font-black text-lg uppercase tracking-wider text-ole-dark group-hover:text-white transition-colors duration-300">
          {title}
        </h3>
      </div>

      {/* Hover overlay CTA */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Link
          href="/contact"
          className="bg-white text-ole-red font-heading font-bold uppercase tracking-widest text-xs px-8 py-3 shadow-lg hover:bg-ole-light transition-colors"
        >
          BOOK NOW
        </Link>
      </div>
    </div>
  );
}
