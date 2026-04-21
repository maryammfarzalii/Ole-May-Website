import Image from "next/image";
import { Calendar } from "lucide-react";

interface NewsCardProps {
  title: string;
  date: string;
  image: string;
}

export default function NewsCard({ title, date, image }: NewsCardProps) {
  return (
    <article className="bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 group overflow-hidden border border-gray-100 hover:border-ole-red">
      {/* Image */}
      <div className="relative w-full aspect-[7/5] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Calendar size={14} className="text-ole-red flex-shrink-0" />
          <span className="text-ole-red font-heading font-bold text-xs uppercase tracking-wider">
            {date}
          </span>
        </div>
        <h3 className="font-heading font-bold text-ole-dark leading-snug line-clamp-3 group-hover:text-ole-red transition-colors">
          {title}
        </h3>
      </div>
    </article>
  );
}
